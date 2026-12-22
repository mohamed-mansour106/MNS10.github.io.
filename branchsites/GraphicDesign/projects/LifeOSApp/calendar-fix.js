document.addEventListener('DOMContentLoaded', function() {
    const calendarEl = document.getElementById('calendar');
    if (!calendarEl) return;
    const status = document.getElementById('lifeos-calendar-status');
    const addButton = document.getElementById('lifeos-add-event');
    if (typeof FullCalendar === 'undefined') {status.textContent='Calendar could not load. Your saved events were not changed.';return;}
    let lastMobile = window.innerWidth <= 768;
    const supportsNotifications = typeof window !== 'undefined' && 'Notification' in window;
    const isMobileView = () => window.innerWidth <= 768;

    let storedEvents;
    try {
        storedEvents = JSON.parse(localStorage.getItem('os_calendar_events') || '[]');
        if (!Array.isArray(storedEvents)) throw new Error();
    } catch {
        status.textContent='Saved events could not be read. Nothing was changed.';return;
    }
    const localDate = date => [date.getFullYear(), String(date.getMonth()+1).padStart(2,'0'), String(date.getDate()).padStart(2,'0')].join('-');
    function openEventEditor(date, start = '09:00', end = '10:00') {
        document.getElementById('event-date-input').value=date;
        document.getElementById('event-start-time').value=start;
        document.getElementById('event-end-time').value=end;
        document.getElementById('event-modal').style.display='flex';
        document.getElementById('event-title-input').focus();
    }

    const calendar = new FullCalendar.Calendar(calendarEl, {
        initialView: isMobileView() ? 'dayGridMonth' : 'timeGridWeek',
        headerToolbar: {
            left: 'prev,next today',
            center: 'title',
            right: isMobileView() ? 'dayGridMonth,timeGridDay' : 'dayGridMonth,timeGridWeek,timeGridDay'
        },
        height: isMobileView() ? 'auto' : undefined,
        slotMinTime: '05:00:00', // Starts the view at 5 AM
        selectable: true, 
        editable: true, 
        events: storedEvents, // 2. Feed the loaded events into the calendar

        // 3. ADD: Fires when you highlight a blank time slot
        select: function(info) {
            if (info.allDay) openEventEditor(info.startStr.slice(0,10));
            else openEventEditor(info.startStr.slice(0,10), info.startStr.slice(11,16), info.endStr.slice(0,10)===info.startStr.slice(0,10)?info.endStr.slice(11,16):'');
        },
        dateClick: function(info) {
            if (info.allDay) openEventEditor(info.dateStr.slice(0,10));
        },

        // 4. MOVE: Fires when you drag and drop an event to a new time/day
        eventDrop: function(info) {
            updateEventInStorage(info.event);
        },

        // 5. RESIZE: Fires when you drag the bottom of an event to make it longer/shorter
        eventResize: function(info) {
            updateEventInStorage(info.event);
        },

        // 6. DELETE: Fires when you click an existing event
        eventClick: function(info) {
            if (confirm(`Do you want to delete the event '${info.event.title}'?`)) {
                info.event.remove(); // Remove from screen
                
                // Filter it out of the array and update localStorage
                storedEvents = storedEvents.filter(e => e.id !== info.event.id);
                localStorage.setItem('os_calendar_events', JSON.stringify(storedEvents));
            }
        }
    });

    calendar.render();
    window.lifeOsCalendar = calendar;
    status.hidden=true;
    addButton.disabled=false;
    addButton.addEventListener('click',()=>openEventEditor(localDate(calendar.getDate())));

    function syncCalendarViewForScreen() {
        if(lastMobile===isMobileView())return;
        lastMobile=isMobileView();
        calendar.setOption('height',lastMobile?'auto':undefined);
        const nextView = lastMobile ? 'dayGridMonth' : 'timeGridWeek';
        const currentView = calendar.view?.type;

        calendar.setOption('headerToolbar', {
            left: 'prev,next today',
            center: 'title',
            right: isMobileView() ? 'dayGridMonth,timeGridDay' : 'dayGridMonth,timeGridWeek,timeGridDay'
        });

        if (currentView !== nextView && (currentView === 'timeGridWeek' || currentView === 'dayGridMonth')) {
            calendar.changeView(nextView);
        }
    }

    function refreshCalendarLayout() {
        requestAnimationFrame(() => {
            syncCalendarViewForScreen();
            calendar.updateSize();
        });
    }

    document.addEventListener('tab:changed', event => {
        if (event.detail?.tabId === 'schedule-section') {
            refreshCalendarLayout();
        }
    });

    window.addEventListener('resize', refreshCalendarLayout);

    // Helper function to update the storage when an event is moved or resized
    function updateEventInStorage(updatedEvent) {
        const index = storedEvents.findIndex(e => e.id === updatedEvent.id);
        if (index !== -1) {
            storedEvents[index].start = updatedEvent.startStr;
            // End might be null for all-day events, so we fall back to the start string
            storedEvents[index].end = updatedEvent.endStr || updatedEvent.startStr; 
            localStorage.setItem('os_calendar_events', JSON.stringify(storedEvents));
        }
    };

    // Modal Logic
    const modal = document.getElementById('event-modal');
    const input = document.getElementById('event-title-input');

    document.getElementById('modal-save').onclick = () => {
        const title = document.getElementById('event-title-input').value.trim();
        const categorySelect = document.getElementById('event-category-input');
        const selectedDate = document.getElementById('event-date-input').value;
        const startTimeManual = document.getElementById('event-start-time').value;
        const endTimeManual = document.getElementById('event-end-time').value || startTimeManual;
        const hasReminder = document.getElementById('event-reminder').checked;

        // Get the color and the text label
        const selectedColor = categorySelect.value;
        const categoryLabel = categorySelect.options[categorySelect.selectedIndex].text;

        if (!title || !selectedDate || !startTimeManual || endTimeManual < startTimeManual) {
            alert('Enter an event name, a date and a start time. End time must not be before start time.');return;
        }
        let link;
        if (window.tempSubtaskLink) {
            try { link = ProjectCompletion.saveCalendarLink(window.tempSubtaskLink); }
            catch { alert('Could not save the project link. No event was added.');return; }
            if (!link) { alert('This project subtask changed. Close this form and open it again from Projects.');return; }
        }
        if (hasReminder && supportsNotifications && Notification.permission === 'default') {
            Notification.requestPermission().catch(()=>{});
        }
        {
            // Combine the manual date with the manual times
            const finalStart = `${selectedDate}T${startTimeManual}:00`;
            const finalEnd = `${selectedDate}T${endTimeManual}:00`;

            const newEvent = {
                id: Date.now().toString(),
                title: `${categoryLabel}: ${title}`,
                start: finalStart, // Use the combined string
                end: finalEnd,     // Use the combined string
                allDay: false,     // Since we are using time, it's not all day
                backgroundColor: selectedColor,
                borderColor: selectedColor,
                reminder: hasReminder,
                notified: false,
                ...(link ? {projectLink:link} : {})
            };

            calendar.addEvent(newEvent);
            
            storedEvents.push(newEvent);
            localStorage.setItem('os_calendar_events', JSON.stringify(storedEvents));

            document.dispatchEvent(new CustomEvent('calendar:event-saved', { detail: newEvent }));
            
            closeModal();
        }
    };

    document.getElementById('modal-cancel').onclick = closeModal;

    function closeModal() {
        modal.style.display = 'none';
        input.value = '';
        document.getElementById('event-date-input').value = '';
        document.getElementById('event-start-time').value = '';
        document.getElementById('event-end-time').value = '';
        document.getElementById('event-reminder').checked = false;
        window.tempSubtaskLink = null;
        calendar.unselect();
    }

    // Close modal if clicking outside the content box
    window.onclick = (event) => {
        if (event.target == modal) closeModal();
    };

    setInterval(() => {
        const now = new Date();
        let eventsChanged = false;

        storedEvents.forEach(event => {
            if (event.reminder && !event.notified) {
                const eventTime = new Date(event.start);
                const diffInMinutes = (eventTime - now) / (1000 * 60);

                // لو فاضل 10 دقائق أو أقل على الموعد
                if (diffInMinutes > 0 && diffInMinutes <= 10) {
                    showNotification(event.title, `موعدك القادم بعد قليل: ${eventTime.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}`);
                    event.notified = true; // علامة إنه تم التنبيه
                    eventsChanged = true;
                }
            }
        });

        if (eventsChanged) {
            localStorage.setItem('os_calendar_events', JSON.stringify(storedEvents));
        }
    }, 60000); // يفحص كل دقيقة

    function showNotification(title, body) {
        if (supportsNotifications && Notification.permission === "granted") {
            new Notification(title, {
                body: body,
                icon: 'assets/icons/icon-192.png' // اختياري: لو عندك لوجو للأكاديمية مثلاً
            });
        }
    };

    


});


