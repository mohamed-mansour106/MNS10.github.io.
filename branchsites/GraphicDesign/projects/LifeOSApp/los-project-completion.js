'use strict';
const ProjectCompletion = (() => {
    const read = key => {
        const value = JSON.parse(localStorage.getItem(key) || '[]');
        if (!Array.isArray(value)) throw new Error('Invalid local records');
        return value;
    };
    const unique = rows => rows.length === 1 ? rows[0] : null;
    const same = (a,b) => a != null && b != null && String(a) === String(b);
    const canonical = v => String(v ?? '').replace(/\s+/gu,' ').trim();
    const pick = (projects, projectId, taskId) => {
        const project = unique(projects.filter(p => same(p?.id, projectId)));
        const task = unique((project?.tasks ?? []).filter(t => same(t?.id, taskId)));
        return {project,task};
    };
    function saveCalendarLink(draft) {
        const projects = read('userProjects');
        const {project,task} = pick(projects,draft.projectId,draft.mainTaskId);
        const sub = draft.subtaskId ? unique((task?.subtasks ?? []).filter(s => s?.id === draft.subtaskId)) : task?.subtasks[draft.subtaskIndex];
        if (!sub || (!draft.subtaskId && (JSON.stringify(task.subtasks) !== draft.snapshot || sub.text !== draft.originalName))) return null;
        if (!sub.id) {
            sub.id = 'sub-' + crypto.randomUUID();
            localStorage.setItem('userProjects',JSON.stringify(projects));
        }
        return {projectId:project.id,mainTaskId:task.id,subtaskId:sub.id};
    }
    function resolve(plannerTask, projects, events) {
        const matches = events.filter(e => same(e?.id, plannerTask.calendarId));
        if (!matches.length) return plannerTask.projectLink ? {state:'missing'} : {state:'ordinary'};
        const event = unique(matches);
        if (!event) return {state:'missing'};
        if (event.projectLink || plannerTask.projectLink) {
            const link = event.projectLink || plannerTask.projectLink;
            const {project,task} = pick(projects,link.projectId,link.mainTaskId);
            const sub = link.subtaskId && unique((task?.subtasks ?? []).filter(s => s?.id === link.subtaskId));
            return sub ? {state:'matched',project,task,sub} : {state:'missing'};
        }
        if (canonical(plannerTask.title) !== canonical(event.title)) return {state:'ordinary'};
        const title = canonical(event.title);
        if (!title.includes('|') || !title.includes(':')) return {state:'ordinary'};
        const hits = [];
        for (const project of projects) for (const task of (project?.tasks ?? [])) for (const sub of (task?.subtasks ?? [])) {
            if (!sub || !project.title || !task?.text || !sub.text) continue;
            const original = canonical(`${project.title} | ${task.text}: ${sub.text}`);
            const earlierSpacing = canonical(`${project.title} | ${task.text} : ${sub.text}`);
            if ([original,earlierSpacing].some(name => title===name || title.endsWith(': '+name))) hits.push({state:'matched',project,task,sub});
        }
        return unique(hits) ?? {state:'missing'};
    }
    function sync(tasks, {preview=false}={}) {
        const projects=read('userProjects'), events=read('os_calendar_events');
        const changed = new Set(), affected = new Set();
        let missing=0, linked=0;
        for (const t of tasks) {
            if (t?.status !== 'done' || (t.calendarId == null && !t.projectLink)) continue;
            const hit=resolve(t,projects,events);
            if (hit.state==='missing') {missing++;continue;}
            if (hit.state!=='matched') continue;
            linked++;
            if (hit.sub.done) continue;
            changed.add(hit.sub); affected.add(hit.project.id);
        }
        if (changed.size && !preview) {
            for (const sub of changed) sub.done=true;
            localStorage.setItem('userProjects', JSON.stringify(projects));
            try {
                Projects.renderProjects();
                if (typeof updateCharts === 'function') updateCharts();
                if (affected.has(Projects.currentProjectId)) {
                    renderMainTasksUI();
                    const current = projects.find(p=>same(p?.id,Projects.currentProjectId));
                    if (current?.tasks.some(t=>same(t?.id,Projects.currentTaskId))) renderSubtasksUI();
                }
            } catch (err) { console.error('Project progress saved; refresh to redraw.',err); }
        }
        return {updated:changed.size,linked,missing};
    }
    return {saveCalendarLink,sync};
})();
