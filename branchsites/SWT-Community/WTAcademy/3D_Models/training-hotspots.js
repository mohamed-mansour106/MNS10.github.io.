(() => {
    const toggle = document.querySelector('.training-parts-toggle');
    const panel = document.getElementById('training-parts');
    const list = panel.querySelector('ul');
    const closeButton = document.getElementById('popup-close');
    let returnFocus = null;

    function setList(open) {
        toggle.setAttribute('aria-expanded', String(open));
        panel.hidden = !open;
        if (open) panel.scrollTop = 0;
    }

    function showPart(component, trigger, openPopup) {
        setList(false);
        returnFocus = trigger;
        openPopup(component);
        closeButton.focus({preventScroll: true});
    }

    toggle.addEventListener('click', () => setList(panel.hidden));
    closeButton.addEventListener('click', () => {
        if (returnFocus?.getClientRects().length) returnFocus.focus({preventScroll: true});
    });
    window.addEventListener('keydown', event => {
        if (event.key !== 'Escape') return;
        if (!panel.hidden) {
            setList(false);
            toggle.focus({preventScroll: true});
        } else if (document.activeElement === closeButton && returnFocus?.getClientRects().length) {
            returnFocus.focus({preventScroll: true});
        }
    });

    window.trainingHotspots = {
        reset() { list.replaceChildren(); },
        bind(marker, component, number, openPopup) {
            const name = component.name.trim();
            marker.type = 'button';
            marker.setAttribute('aria-label', `${number}. ${name}`);
            marker.querySelector('.hotspot-number').textContent = number;
            marker.addEventListener('click', event => {
                event.stopPropagation();
                showPart(component, marker, openPopup);
            });

            const entry = document.createElement('li');
            const button = document.createElement('button');
            const index = document.createElement('span');
            const label = document.createElement('span');
            button.type = 'button';
            index.textContent = number;
            label.textContent = name;
            button.append(index, label);
            button.addEventListener('click', () => showPart(component, toggle, openPopup));
            entry.append(button);
            list.append(entry);
        }
    };
})();
