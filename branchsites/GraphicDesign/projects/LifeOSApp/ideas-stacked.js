const Ideas = {
    init() {
        this.renderIdeas();
    },

    getIdeas() {
        return JSON.parse(localStorage.getItem('userIdeas')) || [];
    },

    // تم تعديل هذه الدالة لتقبل باراميتر يمنع إعادة الرسم إذا كنا "نسحب" العنصر
    saveIdeas(ideas, shouldRender = true) {
        localStorage.setItem('userIdeas', JSON.stringify(ideas));
        if (shouldRender) this.renderIdeas();
    },

    renderIdeas() {
        const board = document.getElementById('ideas-board');
        const lower = document.getElementById('ideas-board-2');
        if (!board || !lower) return;

        const ideas = this.getIdeas();
        const noteColors = ['#fef08a', '#bbf7d0', '#bfdbfe', '#fecdd3', '#ddd6fe', '#fed7aa'];

        const upperCards=[], lowerCards=[];
        const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
        ideas.forEach((idea, index) => {
            const randomColor = noteColors[index % noteColors.length];
            const posX = (Number.isFinite(idea.x) ? idea.x : (Math.random() * 50 + 20));
            const posY = (Number.isFinite(idea.y) ? idea.y : (Math.random() * 50 + 100));
            const zIndex = (Number.isFinite(idea.zIndex) ? idea.zIndex : 10);

            // حساب زاوية ميل عشوائية ثابتة لكل نوتة (أو مخزنة)
            const rotation = (Number.isFinite(idea.rotation) ? idea.rotation : (Math.random() * 10 - 5)); 
            // تخزين الزاوية عشان ما تتغيرش كل شوية
            idea.rotation = rotation;

            const card = `
            <div class="sticky-note" 
                 data-note-index="${index}"
                 style="position: absolute; left: ${posX}px; top: ${posY}px; width: 220px; background: #1e293b; 
                        padding: 15px; border-radius: 8px; border-top: 10px solid ${randomColor}; 
                        cursor: grab; box-shadow: 5px 5px 15px rgba(0,0,0,0.3); z-index: ${zIndex}; transform: rotate(${rotation}deg); transition: transform 0.2s ease;">
                
                <div style="display: flex; justify-content: space-between; align-items: flex-start;">
                    <span style="font-size: 10px; background: rgba(255, 255, 255, 0.05); color: ${randomColor}; padding: 4px 8px; border-radius: 4px; font-weight: bold;">${esc(idea.category)}</span>
                    <div style="display: flex; gap: 10px;">
                        <button onclick="event.stopPropagation(); window.convertIdeaToProject(${index})" title="Convert" style="background: none; border: none; cursor: pointer;">🚀</button>
                        <button onclick="event.stopPropagation(); window.deleteIdea(${index})" title="Delete" style="background: none; border: none; cursor: pointer;">🗑️</button>
                    </div>
                </div>

                <h3 style="color: white; margin: 15px 0 5px 0; font-size: 16px; pointer-events: none;">${esc(idea.title)}</h3>
                <p style="color: #94a3b8; font-size: 12px; line-height: 1.4; pointer-events: none;">${esc(idea.content)}</p>
                <div style="margin-top: 10px; font-size: 9px; color: #475569; pointer-events: none;">${esc(idea.date)}</div>
            </div>`;
            (idea.board === 2 ? lowerCards : upperCards).push(card);
        });
        board.innerHTML=upperCards.join(''); lower.innerHTML=lowerCards.join('');
    }
};




// --- GLOBAL ATTACHMENTS FOR HTML ONCLICK ---

let ideaAddBoard = 1;
window.openIdeaModal = (board = 1) => { ideaAddBoard=board===2?2:1; document.getElementById('ideaModal').style.display='flex'; };
window.closeIdeaModal = () => document.getElementById('ideaModal').style.display = 'none';

window.saveIdea = function() {
    const title = document.getElementById('idea-title').value;
    const content = document.getElementById('idea-content').value;
    const category = document.getElementById('idea-category').value;

    if (!title || !content) return alert("Please fill in both title and content!");

    const ideas = Ideas.getIdeas();
    ideas.unshift({
        id: crypto.randomUUID(), title, content, category, ...(ideaAddBoard===2 ? {board:2} : {}),
        x: 50, y: 150, zIndex: 100,
        date: new Date().toLocaleDateString()
    });

    Ideas.saveIdeas(ideas);
    window.closeIdeaModal();
    document.getElementById('idea-title').value = '';
    document.getElementById('idea-content').value = '';
};

window.deleteIdea = function(index) {
    if (!confirm("Delete this thought?")) return;
    const ideas = Ideas.getIdeas();
    ideas.splice(index, 1);
    Ideas.saveIdeas(ideas);
};



document.addEventListener('DOMContentLoaded', () => Ideas.init());

(() => {
  const section=document.getElementById('idea');
  if(!section)return;
  const main=section.closest('main');
  const upper=document.getElementById('ideas-board'), lower=document.getElementById('ideas-board-2');
  const boards=[upper,lower]; let drag=null;
  const edge=92, maxSpeed=20, deadzone=6;
  const rectContains=(r,x,y)=>x>=r.left&&x<=r.right&&y>=r.top&&y<=r.bottom;
  const at=(x,y)=>rectContains(main.getBoundingClientRect(),x,y)?boards.find(b=>rectContains(b.getBoundingClientRect(),x,y)):null;
  const clearMark=()=>{for(const b of boards)b.parentElement.classList.remove('idea-drop-target')};
  const clamp=(n,min,max)=>Math.min(Math.max(n,min),Math.max(min,max));
  function paint(){
    if(!drag?.ghost)return;
    drag.ghost.style.left=`${drag.x-drag.grabX}px`;drag.ghost.style.top=`${drag.y-drag.grabY}px`;
    const dest=at(drag.x,drag.y);
    clearMark();if(dest&&dest!==drag.source)dest.parentElement.classList.add('idea-drop-target');
  }
  function step(){
    if(!drag?.ghost)return; const r=main.getBoundingClientRect(), y=drag.y;
    let d=y>r.bottom-edge?clamp((y-r.bottom+edge)/edge,0,1):y<r.top+edge?-clamp((r.top+edge-y)/edge,0,1):0;
    if(d){main.scrollTop+=Math.sign(d)*Math.max(1,Math.round(Math.abs(d)*maxSpeed));paint()}
    drag.frame=requestAnimationFrame(step);
  }
  function start(e){
    if(drag||!e.isPrimary||e.button!==0||e.target.closest('button'))return;
    const card=e.target.closest('.sticky-note');if(!card)return;
    const source=card.parentElement, sr=source.getBoundingClientRect();
    const left=sr.left+card.offsetLeft, top=sr.top+card.offsetTop;
    drag={id:e.pointerId,index:Number(card.dataset.noteIndex),card,source,original:localStorage.getItem('userIdeas'),x:e.clientX,y:e.clientY,startX:e.clientX,startY:e.clientY,grabX:e.clientX-left,grabY:e.clientY-top};
    card.setPointerCapture(e.pointerId);
  }
  function move(e){
    if(drag?.id!==e.pointerId)return;drag.x=e.clientX;drag.y=e.clientY;
    if(!drag.ghost){
      if(Math.hypot(drag.x-drag.startX,drag.y-drag.startY)<deadzone)return;
      const ghost=drag.card.cloneNode(true);ghost.classList.add('idea-drag-ghost');ghost.setAttribute('aria-hidden','true');ghost.inert=true;
      drag.ghost=ghost;drag.oldOpacity=drag.card.style.opacity;drag.card.style.opacity='.3';document.body.append(ghost);step();
    }
    e.preventDefault();paint();
  }
  function finish(e,commit){
    if(!drag||e&&drag.id!==e.pointerId)return;
    const cur=drag;drag=null;if(cur.frame)cancelAnimationFrame(cur.frame);clearMark();
    if(!cur.ghost)return;
    cur.ghost.remove();cur.card.style.opacity=cur.oldOpacity;
    const target=commit&&section.classList.contains('active')&&!document.querySelector('#sidebar.open')?at(e.clientX,e.clientY):null;
    if(!target||localStorage.getItem('userIdeas')!==cur.original)return;
    const rows=Ideas.getIdeas(),item=rows[cur.index];if(!item)return;
    const box=target.getBoundingClientRect(), header=target.parentElement.firstElementChild.offsetHeight;
    item.x=clamp(e.clientX-cur.grabX-box.left,0,target.clientWidth-cur.card.offsetWidth);
    item.y=clamp(e.clientY-cur.grabY-box.top,header+4,target.clientHeight-cur.card.offsetHeight-5);
    if(target===lower)item.board=2;else if(item.board===2)delete item.board;
    item.zIndex=1000;Ideas.saveIdeas(rows);
  }
  section.addEventListener('pointerdown',start);document.addEventListener('pointermove',move,{passive:false});document.addEventListener('pointerup',e=>finish(e,true));document.addEventListener('pointercancel',e=>finish(e,false));section.addEventListener('lostpointercapture',e=>finish(e,false));window.addEventListener('blur',()=>finish(null,false));document.addEventListener('tab:changed',()=>finish(null,false));document.addEventListener('keydown',e=>{if(e.key==='Escape')finish(null,false)});
})();
