/*
 * The three imported layouts use their own semantic class names.  This adapter
 * gives their visible fields the same block contract as the built-in layouts,
 * before saved values are applied or the editor attaches its handlers.
 */
(function () {
    const requiredDefaults = {
        'wedding-date': '2026-09-10',
        'venue-name': 'Площадка будет объявлена позже',
        'venue-address': 'Адрес будет указан в приглашении',
        'venue-lat': '55.755826',
        'venue-lng': '37.617300',
        'dress-code-title': 'Дресс-код',
        'dress-code-text': 'Будем рады, если вы поддержите палитру нашего праздника',
        'coordinator-title': 'Координатор',
        'coordinator-contact': 'Анна, +7 900 000-00-00',
    };

    function first(root, selector) {
        return root.querySelector(selector);
    }

    function mark(root, selector, blockId, editClass = 'js-edit-textarea') {
        const element = first(root, selector);
        if (!element) return null;
        element.dataset.blockId = blockId;
        element.classList.add(editClass);
        return element;
    }

    function ensureBlock(root, blockId, value) {
        if (root.querySelector(`[data-block-id="${blockId}"]`)) return;
        const element = document.createElement('span');
        element.dataset.blockId = blockId;
        element.hidden = true;
        element.textContent = value;
        root.appendChild(element);
    }

    function prepareTimeline(root, itemSelector, timeSelector, titleSelector) {
        const items = Array.from(root.querySelectorAll(itemSelector));
        if (!items.length) return;

        const timeline = items[0].parentElement;
        timeline.classList.add('timeline');
        timeline.dataset.blockId = 'timeline';
        items.forEach((item, index) => {
            item.classList.add('timeline-item');
            mark(item, timeSelector, `timeline-${index}-time`, 'js-edit-time');
            mark(item, titleSelector, `timeline-${index}-title`, 'js-edit-title');
        });
    }

    function prepareRsvp(root) {
        const form = first(root, 'form');
        if (!form) return;
        form.id = 'rsvpForm';
        form.removeAttribute('data-demo');
        const name = first(form, 'input[name="name"], input[name="guest-name"]');
        if (name) {
            name.id = 'guestName';
            name.name = 'name';
            const nameLabel = first(form, 'label[for="guest-name"], label[for="guestName"]');
            if (nameLabel) nameLabel.htmlFor = 'guestName';
        }
        first(form, 'button[type="submit"]')?.removeAttribute('disabled');
        if (!root.querySelector('#formMessage')) {
            const message = document.createElement('div');
            message.id = 'formMessage';
            message.setAttribute('aria-live', 'polite');
            form.after(message);
        }
    }

    function prepareBotanic(root) {
        mark(root, '.hero-title', 'hero-title', 'js-edit-textarea');
        mark(root, '.couple-names', 'hero-names');
        mark(root, '.wedding-date', 'hero-date', 'js-edit-date');
        mark(root, '.hero-note p', 'hero-note', 'js-edit-textarea');
        const heroImage = mark(root, '.hero-photo img', 'hero-image', 'js-edit-image');
        if (heroImage) {
            heroImage.dataset.imageBlock = 'true';
            heroImage.dataset.imagePositionBlock = 'hero-image-position';
        }
        mark(root, '.story-card-title', 'story-title', 'js-edit-textarea');
        const storyTimeline = first(root, '.story-timeline');
        if (storyTimeline) storyTimeline.dataset.storyTimeline = 'true';
        root.querySelectorAll('.story-event').forEach((item, index) => {
            mark(item, '.story-year', `story-${index}-year`, 'js-edit-title');
            mark(item, '.story-copy', `story-${index}-text`, 'js-edit-textarea');
        });
        mark(root, '.dresscode-title', 'dress-code-title', 'js-edit-title');
        mark(root, '.dresscode-subtitle', 'dress-code-subtitle', 'js-edit-title');
        mark(root, '.dresscode-copy', 'dress-code-text');
        root.querySelectorAll('.dresscode-swatches li').forEach((swatch, index) => {
            swatch.dataset.blockId = `dress-code-color-${index}`;
            swatch.dataset.colorBlock = 'true';
            swatch.classList.add('js-edit-color');
            swatch.title = 'Нажмите, чтобы выбрать цвет';
        });
        const address = mark(root, '.location-text', 'venue-address');
        if (address) address.title = 'Нажмите, чтобы указать адрес для маршрута';
        const venueImage = mark(root, '.location-map img', 'venue-image', 'js-edit-image');
        if (venueImage) {
            venueImage.dataset.imageBlock = 'true';
            venueImage.dataset.imagePositionBlock = 'venue-image-position';
        }
        const routeButton = mark(root, '.location-button', 'venue-map-button-label', 'js-edit-title');
        if (routeButton) routeButton.dataset.venueRoute = 'true';
        mark(root, '.timing-title', 'timeline-section-title', 'js-edit-title');
        prepareTimeline(root, '.timing-item', '.timing-time', '.timing-label');
        prepareRsvp(root);
        mark(root, '.rsvp-title', 'rsvp-title', 'js-edit-title');
        mark(root, '.rsvp-lead', 'rsvp-lead');
        mark(root, '.rsvp-deadline', 'rsvp-deadline', 'js-edit-title');
        mark(root, '.rsvp-kicker', 'rsvp-kicker', 'js-edit-title');
        root.querySelectorAll('.rsvp-field > span').forEach((label, index) => {
            mark(label.parentElement, ':scope > span', `rsvp-field-${index}-label`, 'js-edit-title');
        });
        mark(root, '.rsvp-options-title', 'rsvp-attendance-label', 'js-edit-title');
        root.querySelectorAll('.rsvp-radio > span').forEach((label, index) => {
            mark(label.parentElement, ':scope > span', `rsvp-option-${index}-label`, 'js-edit-title');
        });
        mark(root, '.rsvp-button', 'rsvp-submit-label', 'js-edit-title');
        mark(root, '.rsvp-signature', 'rsvp-signature', 'js-edit-title');
    }

    function prepareEditorial(root) {
        // Верхняя навигация тоже остаётся частью приглашения: её можно
        // переименовать под формат конкретного праздника.
        mark(root, '.nav .monogram', 'hero-monogram', 'js-edit-title');
        mark(root, '.nav-links a[href="#schedule"]', 'nav-program-label', 'js-edit-title');
        mark(root, '.hero-copy > .eyebrow', 'hero-kicker', 'js-edit-title');
        const heroImage = mark(root, '.hero > .hero-photo', 'hero-image', 'js-edit-image');
        if (heroImage) {
            heroImage.dataset.imageBlock = 'true';
            heroImage.dataset.imagePositionBlock = 'hero-image-position';
        }
        mark(root, '.names', 'hero-names');
        mark(root, '.hero-date', 'hero-date', 'js-edit-date');
        mark(root, '#countdown-title', 'countdown-title', 'js-edit-title');
        mark(root, '.venue-name', 'venue-name', 'js-edit-title');
        mark(root, '.venue-address', 'venue-address');
        const venueImage = mark(root, '.venue-photo img', 'venue-image', 'js-edit-image');
        if (venueImage) {
            venueImage.dataset.imageBlock = 'true';
            venueImage.dataset.imagePositionBlock = 'venue-image-position';
        }
        mark(root, '.venue a.button', 'venue-map-button-label', 'js-edit-title');
        mark(root, '#dresscode-title', 'dress-code-title', 'js-edit-title');
        mark(root, '.dresscode-copy', 'dress-code-text');
        mark(root, '.dresscode-note', 'dress-code-note', 'js-edit-textarea');
        const dresscodeImage = mark(root, '.dresscode-lookbook img', 'dress-code-image', 'js-edit-image');
        if (dresscodeImage) {
            dresscodeImage.dataset.imageBlock = 'true';
            dresscodeImage.dataset.imagePositionBlock = 'dress-code-image-position';
        }
        root.querySelectorAll('.swatch').forEach((swatch, index) => {
            const color = mark(swatch, 'i', `dress-code-color-${index}`, 'js-edit-color');
            if (color) color.dataset.colorBlock = 'true';

            const textNodes = Array.from(swatch.childNodes)
                .filter(node => node.nodeType === Node.TEXT_NODE && node.textContent.trim());
            if (!textNodes.length) return;
            const label = document.createElement('span');
            label.className = 'swatch-label';
            label.textContent = textNodes.map(node => node.textContent.trim()).join(' ');
            textNodes.forEach(node => node.remove());
            swatch.append(label);
            mark(swatch, '.swatch-label', `dress-code-color-${index}-label`, 'js-edit-title');
        });
        mark(root, '.rsvp .eyebrow', 'rsvp-kicker', 'js-edit-title');
        mark(root, '#rsvp-title', 'rsvp-title', 'js-edit-title');
        mark(root, '.rsvp-copy', 'rsvp-copy');
        mark(root, 'footer .monogram', 'footer-monogram', 'js-edit-title');
        mark(root, 'footer nav a[href="#schedule"]', 'footer-nav-program-label', 'js-edit-title');
        mark(root, 'footer nav a[href="#venue"]', 'footer-nav-venue-label', 'js-edit-title');
        mark(root, 'footer nav a[href="#rsvp"]', 'footer-nav-rsvp-label', 'js-edit-title');
        mark(root, '.footer-note', 'footer-note', 'js-edit-title');
        prepareTimeline(root, '.timeline li', 'time', 'p');
        prepareRsvp(root);
    }

    function prepareMikhailSofia(root) {
        const monogram = mark(root, '.site-header .monogram', 'header-monogram', 'js-edit-title');
        if (monogram) monogram.dataset.preserveAmpersand = 'true';
        const heroNames = mark(root, '#couple-names', 'hero-names');
        if (heroNames) {
            heroNames.dataset.preserveAmpersand = 'true';
            heroNames.dataset.nameLines = 'true';
        }
        mark(root, '.hero__date', 'hero-date', 'js-edit-date');
        mark(root, '.hero__content > p', 'hero-intro', 'js-edit-textarea');
        const headerDate = mark(root, '.site-header time', 'header-date', 'js-edit-date');
        if (headerDate) headerDate.dataset.syncWith = 'hero-date';
        mark(root, '#program-title', 'timeline-section-title', 'js-edit-title');
        mark(root, '.program__intro', 'timeline-intro', 'js-edit-textarea');
        mark(root, '#location-title', 'venue-section-title', 'js-edit-title');
        mark(root, '.location__details h3', 'venue-name', 'js-edit-title');
        mark(root, '.location__details > p:not(.location__address)', 'venue-description', 'js-edit-textarea');
        const address = mark(root, '.location__address span', 'venue-address');
        if (address) address.title = 'Нажмите, чтобы указать адрес для маршрута';
        const venueImage = mark(root, '.location__photo img', 'venue-image', 'js-edit-image');
        if (venueImage) {
            venueImage.dataset.imageBlock = 'true';
            venueImage.dataset.imagePositionBlock = 'venue-image-position';
        }
        const routeButton = first(root, '.location__button');
        if (routeButton) {
            routeButton.dataset.venueRoute = 'true';
            if (!routeButton.querySelector('.location__button-label')) {
                const label = document.createElement('span');
                label.className = 'location__button-label';
                Array.from(routeButton.childNodes)
                    .filter(node => node.nodeType === Node.TEXT_NODE)
                    .forEach(node => label.append(node));
                routeButton.prepend(label);
            }
        }
        mark(root, '.location__button-label', 'venue-map-button-label', 'js-edit-title');
        root.querySelectorAll('.location__notes li').forEach((item, index) => {
            mark(item, 'b', `venue-note-${index}-title`, 'js-edit-title');
            mark(item, 'span', `venue-note-${index}-text`, 'js-edit-textarea');
        });
        mark(root, '#dress-code-title', 'dress-code-title', 'js-edit-title');
        mark(root, '.dress-code__intro', 'dress-code-text');
        const dresscodeImage = mark(root, '.dress-code__lookbook img', 'dress-code-image', 'js-edit-image');
        if (dresscodeImage) {
            dresscodeImage.dataset.imageBlock = 'true';
            dresscodeImage.dataset.imagePositionBlock = 'dress-code-image-position';
        }
        root.querySelectorAll('.dress-code__palette i').forEach((swatch, index) => {
            swatch.dataset.blockId = `dress-code-color-${index}`;
            swatch.dataset.colorBlock = 'true';
            swatch.classList.add('js-edit-color');
            swatch.title = 'Нажмите, чтобы выбрать цвет';
        });
        prepareTimeline(root, '.program__timeline li', '.program__time', 'h3');
        root.querySelectorAll('.program__timeline li').forEach(item => {
            const icon = item.querySelector('.program__icon');
            if (icon) icon.dataset.removableIcon = 'true';
        });
        prepareRsvp(root);

        // Тексты формы RSVP — часть сценария приглашения, поэтому их тоже
        // редактируют в конструкторе. Сами поля формы остаются доступными
        // гостю на опубликованной странице.
        mark(root, '#attendance-title', 'rsvp-title', 'js-edit-textarea');
        mark(root, '.attendance__intro', 'rsvp-copy', 'js-edit-textarea');
        mark(root, '.attendance__form > label[for="guestName"]', 'rsvp-name-label', 'js-edit-title');
        mark(root, '.attendance__form legend', 'rsvp-attendance-label', 'js-edit-title');
        root.querySelectorAll('.attendance__choice > span').forEach((label, index) => {
            mark(label.parentElement, ':scope > span', `rsvp-option-${index}-label`, 'js-edit-title');
        });

        // Не делаем редактируемой всю кнопку: так сохранится декоративная
        // стрелка, а менять можно будет только её подпись.
        const submitButton = first(root, '.attendance__form button[type="submit"]');
        if (submitButton && !submitButton.querySelector('.attendance__submit-label')) {
            const label = document.createElement('span');
            label.className = 'attendance__submit-label';
            Array.from(submitButton.childNodes)
                .filter(node => node.nodeType === Node.TEXT_NODE)
                .forEach(node => label.append(node));
            submitButton.prepend(label);
        }
        mark(root, '.attendance__submit-label', 'rsvp-submit-label', 'js-edit-title');
    }

    function prepareAtelier(root) {
        const monogram = mark(root, '.atelier-monogram', 'header-monogram', 'js-edit-title');
        if (monogram) monogram.dataset.preserveAmpersand = 'true';
        mark(root, '#couple-names', 'hero-names');
        mark(root, '.invitation-card__date', 'hero-date', 'js-edit-date');
        const heroImage = mark(root, '.invitation-card__image', 'hero-image', 'js-edit-image');
        if (heroImage) {
            heroImage.dataset.imageBlock = 'true';
            heroImage.dataset.imagePositionBlock = 'hero-image-position';
        }
        mark(root, '#details-title', 'timeline-section-title', 'js-edit-title');
        mark(root, '.atelier-details__intro', 'timeline-intro', 'js-edit-textarea');
        mark(root, '.details-card h3', 'venue-name', 'js-edit-title');
        const address = mark(root, '.details-card__address', 'venue-address', 'js-edit-textarea');
        if (address) address.title = 'Нажмите, чтобы указать адрес для маршрута';
        const route = mark(root, '.outline-button', 'venue-map-button-label', 'js-edit-title');
        if (route) route.dataset.venueRoute = 'true';
        prepareTimeline(root, '.atelier-timeline li', 'time', 'h3');
        root.querySelectorAll('.atelier-timeline li').forEach((item, index) => {
            mark(item, 'p', `timeline-${index}-desc`, 'js-edit-textarea');
        });
        mark(root, '#dress-code-title', 'dress-code-title', 'js-edit-title');
        mark(root, '.atelier-dress__copy > p', 'dress-code-text', 'js-edit-textarea');
        const dressImage = mark(root, '.atelier-dress__image img', 'dress-code-image', 'js-edit-image');
        if (dressImage) {
            dressImage.dataset.imageBlock = 'true';
            dressImage.dataset.imagePositionBlock = 'dress-code-image-position';
        }
        root.querySelectorAll('.atelier-palette i').forEach((swatch, index) => {
            swatch.dataset.blockId = `dress-code-color-${index}`;
            swatch.dataset.colorBlock = 'true';
            swatch.classList.add('js-edit-color');
        });
        prepareRsvp(root);
        mark(root, '#attendance-title', 'rsvp-title', 'js-edit-title');
        mark(root, '.atelier-attendance__inner > p:not(.atelier-attendance__script)', 'rsvp-copy', 'js-edit-textarea');
        mark(root, '.atelier-form > label', 'rsvp-name-label', 'js-edit-title');
        mark(root, '.atelier-form legend', 'rsvp-attendance-label', 'js-edit-title');
        root.querySelectorAll('.atelier-form fieldset label span').forEach((label, index) => {
            mark(label.parentElement, ':scope > span', `rsvp-option-${index}-label`, 'js-edit-title');
        });
        const submitButton = first(root, '.atelier-form button[type="submit"]');
        if (submitButton && !submitButton.querySelector('.atelier-submit-label')) {
            const label = document.createElement('span');
            label.className = 'atelier-submit-label';
            Array.from(submitButton.childNodes)
                .filter(node => node.nodeType === Node.TEXT_NODE)
                .forEach(node => label.append(node));
            submitButton.prepend(label);
        }
        mark(root, '.atelier-submit-label', 'rsvp-submit-label', 'js-edit-title');
    }

    function prepareLumiere(root) {
        mark(root, '.section-black .section-text', 'invitation-text', 'js-edit-textarea');
        mark(root, '.dresscode-grid + .section-text', 'dress-code-note', 'js-edit-textarea');
        mark(root, '.footer-sub', 'footer-date', 'js-edit-title');
        root.querySelectorAll('.dresscode-cell').forEach((cell, index) => {
            const swatch = mark(cell, '.dresscode-swatch', `dress-code-color-${index}`, 'js-edit-color');
            if (swatch) swatch.dataset.colorBlock = 'true';
            mark(cell, '.dresscode-name', `dress-code-color-${index}-label`, 'js-edit-title');
        });
        prepareRsvp(root);
    }

    function prepareRose(root) {
        const names = root.querySelector('.hero-names');
        if (names) {
            const addNameBreaks = () => {
                if (names.children.length || !names.textContent.includes('&')) return;
                const text = names.textContent;
                const position = text.indexOf('&');
                const separator = document.createElement('span');
                separator.className = 'rose-name-separator';
                separator.textContent = '&';
                names.replaceChildren(document.createTextNode(text.slice(0, position).trim()), separator,
                    document.createTextNode(text.slice(position + 1).trim()));
            };
            new MutationObserver(addNameBreaks).observe(names, { childList: true, characterData: true, subtree: true });
            addNameBreaks();
        }
        mark(root, '.hero-dear', 'hero-dear', 'js-edit-title');
        mark(root, '.hero-text', 'hero-invitation', 'js-edit-textarea');
        mark(root, '.hero-venue', 'hero-venue', 'js-edit-textarea');
        mark(root, '.palette-row + .section-text', 'dress-code-note', 'js-edit-textarea');
        mark(root, '.footer-sub', 'footer-meta', 'js-edit-title');
        root.querySelectorAll('.palette-swatch, .dresscode-swatch').forEach((swatch, index) => {
            swatch.dataset.blockId = `dress-code-color-${index}`;
            swatch.dataset.colorBlock = 'true';
            swatch.classList.add('js-edit-color');
        });
        if (!document.body.classList.contains('editor-page') && 'IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
            const observer = new IntersectionObserver(entries => {
                entries.forEach(entry => {
                    if (!entry.isIntersecting) return;
                    entry.target.classList.remove('rose-entrance-pending');
                    observer.unobserve(entry.target);
                });
            }, { rootMargin: '0px 0px -8% 0px', threshold: 0.01 });
            root.querySelectorAll('.section > .container, .footer .container').forEach(element => {
                const bounds = element.getBoundingClientRect();
                if (bounds.bottom > 0 && bounds.top < innerHeight * .92) return;
                element.classList.add('rose-entrance', 'rose-entrance-pending');
                observer.observe(element);
            });
        }
        prepareRsvp(root);
    }

    function prepareWatercolorFrame(root) {
        mark(root, '.watercolor-kicker', 'hero-kicker', 'js-edit-title');
        mark(root, '.watercolor-title', 'hero-title', 'js-edit-title');
        const names = mark(root, '.watercolor-names', 'hero-names');
        if (names) {
            names.dataset.preserveAmpersand = 'true';
            names.dataset.nameLines = 'true';
        }
        mark(root, '.watercolor-date', 'hero-date', 'js-edit-date');
        mark(root, '.watercolor-time', 'hero-time', 'js-edit-title');
        mark(root, '.watercolor-place', 'hero-location', 'js-edit-textarea');
        mark(root, '.watercolor-hero-rsvp', 'hero-rsvp-label', 'js-edit-title');
        mark(root, '.watercolor-venue-kicker', 'venue-section-title', 'js-edit-title');
        mark(root, '.watercolor-venue-name', 'venue-name', 'js-edit-title');
        const address = mark(root, '.watercolor-venue-address', 'venue-address', 'js-edit-textarea');
        if (address) address.title = 'Нажмите, чтобы указать адрес для маршрута';
        const route = mark(root, '.watercolor-route', 'venue-map-button-label', 'js-edit-title');
        if (route) route.dataset.venueRoute = 'true';
        mark(root, '.watercolor-dress-title', 'dress-code-title', 'js-edit-title');
        mark(root, '.watercolor-dress-copy', 'dress-code-text', 'js-edit-textarea');
        root.querySelectorAll('.watercolor-palette button i').forEach((swatch, index) => {
            swatch.dataset.blockId = `dress-code-color-${index}`;
            swatch.dataset.colorBlock = 'true';
            swatch.classList.add('js-edit-color');
        });
        prepareWatercolorTimeline(root);
        const detailsImage = mark(root, '.watercolor-details-photo img', 'details-image', 'js-edit-image');
        if (detailsImage) {
            detailsImage.dataset.imageBlock = 'true';
            detailsImage.dataset.imagePositionBlock = 'details-image-position';
        }
        prepareRsvp(root);
        mark(root, '.watercolor-rsvp-kicker', 'rsvp-title', 'js-edit-title');
        mark(root, '.watercolor-rsvp-copy', 'rsvp-copy', 'js-edit-textarea');
        mark(root, '.watercolor-rsvp-form > label', 'rsvp-name-label', 'js-edit-title');
        mark(root, '.watercolor-rsvp-options legend', 'rsvp-attendance-label', 'js-edit-title');
        root.querySelectorAll('.watercolor-rsvp-option span').forEach((label, index) => {
            mark(label.parentElement, ':scope > span', `rsvp-option-${index}-label`, 'js-edit-title');
        });
        mark(root, '.watercolor-rsvp-submit', 'rsvp-submit-label', 'js-edit-title');
        mark(root, '.watercolor-welcome-title', 'welcome-title', 'js-edit-title');
        mark(root, '.watercolor-welcome-copy', 'welcome-copy', 'js-edit-textarea');
    }

    function prepareWatercolorTimeline(root) {
        const section = first(root, '.watercolor-program-section');
        if (!section) return;

        mark(root, '.watercolor-program-title', 'timeline-section-title', 'js-edit-title');
        const items = Array.from(section.querySelectorAll('.watercolor-program-item'));
        items.forEach((item, index) => {
            mark(item, '.watercolor-program-time', `timeline-${index}-time`, 'js-edit-time');
            mark(item, '.watercolor-program-label', `timeline-${index}-title`, 'js-edit-title');
        });

        if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
            section.classList.add('is-timeline-visible');
            items.forEach(item => item.classList.add('is-timeline-visible'));
            return;
        }

        section.classList.add('is-timeline-ready');
        if (!window.IntersectionObserver) {
            section.classList.add('is-timeline-visible');
            items.forEach(item => item.classList.add('is-timeline-visible'));
            return;
        }

        if (window.matchMedia?.('(max-width: 680px)').matches) {
            const itemObserver = new IntersectionObserver(entries => {
                entries.forEach(entry => {
                    if (!entry.isIntersecting) return;
                    entry.target.classList.add('is-timeline-visible');
                    itemObserver.unobserve(entry.target);
                });
            }, { threshold: .45 });
            items.forEach(item => itemObserver.observe(item));
            return;
        }

        const sectionObserver = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) return;
                section.classList.add('is-timeline-visible');
                sectionObserver.unobserve(section);
            });
        }, { threshold: .28 });
        sectionObserver.observe(section);
    }

    function prepareLoveFrames(root) {
        const host = root.querySelector('.lf');
        if (!host || host.dataset.calendarReady) return;
        host.dataset.calendarReady = 'true';
        const dateEl = host.querySelector('[data-block-id="hero-date"]');
        const wedding = host.querySelector('[data-block-id="wedding-date"]');
        const grid = host.querySelector('.lf-calendar-days');
        const months = ['января','февраля','марта','апреля','мая','июня','июля','августа','сентября','октября','ноября','декабря'];
        function render() {
            if (dateEl.querySelector('input')) return;
            const value = dateEl.textContent.trim().toLowerCase();
            const match = value.match(/(\d{1,2})\s+([а-я]+)\s+(\d{4})/);
            if (!match || !months.includes(match[2])) return;
            const day = Number(match[1]), month = months.indexOf(match[2]), year = Number(match[3]);
            const date = new Date(year, month, day);
            if (date.getDate() !== day || date.getMonth() !== month) return;
            const iso = `${year}-${String(month + 1).padStart(2,'0')}-${String(day).padStart(2,'0')}`;
            if (wedding.textContent !== iso) wedding.textContent = iso;
            const title = date.toLocaleDateString('ru-RU', {month:'long', year:'numeric'});
            host.querySelector('.lf-calendar-month').textContent = title;
            host.querySelector('.lf-date-repeat').textContent = date.toLocaleDateString('ru-RU');
            grid.replaceChildren();
            const offset = (new Date(year, month, 1).getDay() + 6) % 7;
            for (let i=0; i<offset; i++) { const cell=document.createElement('span');cell.setAttribute('aria-hidden','true');grid.append(cell); }
            for (let i=1; i<=new Date(year,month+1,0).getDate(); i++) {
                const cell=document.createElement('span');cell.textContent=i;
                if(i===day){cell.className='lf-selected';cell.setAttribute('aria-label', `${i} ${match[2]} — день свадьбы`);}
                grid.append(cell);
            }
        }
        render();
        // The shared date editor overwrites its parsed value with display text.
        // Restore the ISO value only for this template, after its click handler.
        dateEl.addEventListener('click', () => setTimeout(() => {
            const input = host.querySelector('input.editor-input[type="date"]');
            if (input && !input.value) input.value = wedding.textContent.trim();
        }, 0));
        new MutationObserver(render).observe(dateEl, {childList:true,characterData:true,subtree:true});
    }

    function prepareBlackSatinEnvelope(root) {
        const host = root.querySelector('.black-satin');
        const gate = host?.querySelector('.bs-gate');
        const pages = host?.querySelector('.bs-invitation');
        const button = gate?.querySelector('.bs-gate-envelope');
        if (!gate || !pages || !button || gate.dataset.ready) return;
        gate.dataset.ready = 'true';
        gate.hidden = false;
        pages.inert = true;
        pages.setAttribute('aria-hidden', 'true');
        document.body.classList.add('bs-gate-locked');
        window.scrollTo({top: 0, left: 0, behavior: 'instant'});
        let opening = false;
        function syncNames() {
            const names = pages.querySelector('[data-block-id="hero-names"]');
            if (names) gate.querySelector('.bs-gate-paper-names').textContent = names.textContent.trim();
        }
        syncNames();
        const namesObserver = new MutationObserver(syncNames);
        namesObserver.observe(pages, {childList:true,characterData:true,subtree:true});
        const focusObserver = new ResizeObserver(() => {
            if (!opening && button.getBoundingClientRect().width) {
                button.focus({preventScroll:true});
                focusObserver.disconnect();
            }
        });
        focusObserver.observe(button);
        function trapFocus(event) {
            if (event.key !== 'Tab' || gate.hidden) return;
            event.preventDefault();
            button.focus({preventScroll:true});
        }
        document.addEventListener('keydown', trapFocus);
        function finishOpening() {
            gate.hidden = true;
            pages.inert = false;
            pages.removeAttribute('aria-hidden');
            document.body.classList.remove('bs-gate-locked');
            document.removeEventListener('keydown', trapFocus);
            focusObserver.disconnect();
            namesObserver.disconnect();
            window.scrollTo({top:0,left:0,behavior:'instant'});
            pages.focus({preventScroll:true});
        }
        button.addEventListener('click', () => {
            if (opening) return;
            opening = true;
            button.disabled = true;
            gate.classList.add('is-opening');
            const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
            window.setTimeout(finishOpening, reducedMotion ? 0 : 1450);
        });
    }

    function prepareBlackSatin(root) {
        const host = root.querySelector('.black-satin');
        if (!host || host.dataset.dateReady) return;
        const dateEl = host.querySelector('[data-block-id="hero-date"]');
        const wedding = host.querySelector('[data-block-id="wedding-date"]');
        const monthLabel = host.querySelector('.bs-month');
        const grid = host.querySelector('.bs-calendar-days');
        if (!dateEl || !wedding || !monthLabel || !grid) return;
        host.dataset.dateReady = 'true';
        const months = ['января','февраля','марта','апреля','мая','июня','июля','августа','сентября','октября','ноября','декабря'];
        const isoDate = date => `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2,'0')}-${String(date.getDate()).padStart(2,'0')}`;
        const heart = grid.querySelector('.bs-day-selected svg').cloneNode(true);
        grid.tabIndex = 0;
        grid.setAttribute('role', 'region');
        grid.title = 'Листайте даты влево и вправо';
        let rendered = '';
        let revealed = false;
        let animationFrame = 0;
        const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
        function stopAnimation() {
            cancelAnimationFrame(animationFrame);
            animationFrame = 0;
        }
        function centerSelected(animate = false) {
            const selected = grid.querySelector('.bs-day-selected');
            if (!selected || !grid.clientWidth) return;
            stopAnimation();
            const destination = Math.max(0, Math.min(grid.scrollWidth - grid.clientWidth,
                selected.offsetLeft - (grid.clientWidth - selected.offsetWidth) / 2));
            if (!animate || reducedMotion.matches) { grid.scrollLeft = destination; return; }
            const start = grid.scrollLeft;
            const started = performance.now();
            function frame(now) {
                const progress = Math.min(1, (now - started) / 1400);
                const eased = progress < .5 ? 4 * progress ** 3 : 1 - (-2 * progress + 2) ** 3 / 2;
                grid.scrollLeft = start + (destination - start) * eased;
                animationFrame = progress < 1 ? requestAnimationFrame(frame) : 0;
            }
            animationFrame = requestAnimationFrame(frame);
        }
        const visibility = new IntersectionObserver(entries => {
            if (revealed || !rendered || !entries.some(entry => entry.isIntersecting)) return;
            revealed = true;
            visibility.disconnect();
            centerSelected(true);
        }, {threshold: .65, rootMargin: '0px 0px -100px 0px'});
        visibility.observe(grid);
        new ResizeObserver(() => { if (revealed) centerSelected(); }).observe(grid);
        function takeControl() {
            stopAnimation();
            revealed = true;
            visibility.disconnect();
        }
        grid.addEventListener('pointerdown', takeControl, {passive:true});
        grid.addEventListener('wheel', takeControl, {passive:true});
        function render() {
            if (!host.contains(dateEl)) return;
            const match = dateEl.textContent.trim().toLowerCase().match(/^(\d{1,2})\s+([а-я]+)\s+(\d{4})$/);
            if (!match || !months.includes(match[2])) return;
            const day = Number(match[1]), month = months.indexOf(match[2]), year = Number(match[3]);
            const date = new Date(year, month, day, 12);
            if (date.getDate() !== day || date.getMonth() !== month || date.getFullYear() !== year) return;
            const iso = isoDate(date);
            if (wedding.textContent !== iso) wedding.textContent = iso;
            dateEl.dateTime = iso;
            const footerDate = host.querySelector('[data-bs-footer-date]');
            if (footerDate) {
                footerDate.dateTime = iso;
                const footerLabel = `${String(day).padStart(2,'0')}.${String(month + 1).padStart(2,'0')}.${year}`;
                if (footerDate.textContent !== footerLabel) footerDate.textContent = footerLabel;
            }
            if (rendered === iso) return;
            rendered = iso;
            const label = date.toLocaleDateString('ru-RU', {month:'long',year:'numeric'}).replace(/\s*г\.$/, '');
            monthLabel.textContent = label.charAt(0).toUpperCase() + label.slice(1);
            const full = `${day} ${months[month]} ${year} — день свадьбы`;
            grid.setAttribute('aria-label', full);
            const cells = document.createDocumentFragment();
            const daysInMonth = new Date(year, month + 1, 0, 12).getDate();
            for (let number = 1; number <= daysInMonth; number++) {
                const cell = document.createElement('time');
                const cellDate = new Date(year, month, number, 12);
                cell.dateTime = isoDate(cellDate);
                if (number === day) {
                    cell.className = 'bs-day-selected';
                    cell.setAttribute('aria-label', full);
                    cell.setAttribute('aria-current', 'date');
                    const value = document.createElement('span');
                    value.textContent = String(number);
                    cell.append(heart.cloneNode(true), value);
                } else {
                    cell.textContent = String(number);
                    cell.setAttribute('aria-label', cellDate.toLocaleDateString('ru-RU', {day:'numeric',month:'long',year:'numeric'}));
                }
                cells.append(cell);
            }
            grid.replaceChildren(cells);
            requestAnimationFrame(() => { if (revealed) centerSelected(); else grid.scrollLeft = 0; });
        }
        render();
        grid.addEventListener('keydown', event => {
            const step = grid.clientWidth / 5;
            if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
            takeControl();
            event.preventDefault();
            event.stopPropagation();
            if (event.key === 'Home') grid.scrollLeft = 0;
            else if (event.key === 'End') grid.scrollLeft = grid.scrollWidth;
            else grid.scrollLeft += event.key === 'ArrowRight' ? step : -step;
        });
        let drag = null;
        grid.addEventListener('pointerdown', event => {
            if (event.pointerType !== 'mouse' || event.button !== 0) return;
            drag = {x: event.clientX, scroll: grid.scrollLeft};
            grid.setPointerCapture(event.pointerId);
        });
        grid.addEventListener('pointermove', event => {
            if (!drag) return;
            grid.dataset.dragging = 'true';
            grid.scrollLeft = drag.scroll + drag.x - event.clientX;
        });
        const stopDrag = () => { drag = null; delete grid.dataset.dragging; };
        grid.addEventListener('pointerup', stopDrag);
        grid.addEventListener('pointercancel', stopDrag);
        grid.addEventListener('lostpointercapture', stopDrag);
        // The existing editor owns date persistence; this label opens its date field.
        if (document.body.classList.contains('editor-page')) {
            monthLabel.setAttribute('role', 'button');
            monthLabel.tabIndex = 0;
            monthLabel.title = 'Нажмите, чтобы изменить дату свадьбы';
            function editDate(event) {
                event?.stopPropagation();
                if (host.querySelector('.bs-calendar input')) return;
                const iso = wedding.textContent.trim();
                dateEl.click();
                const input = host.querySelector('.bs-calendar input[type="date"]');
                if (input) input.value = iso;
            }
            monthLabel.addEventListener('click', editDate);
            monthLabel.addEventListener('keydown', event => {
                if (event.key !== 'Enter' && event.key !== ' ') return;
                event.preventDefault();
                editDate(event);
            });
        }
        function syncRoute() {
            const link = host.querySelector('[data-bs-route]');
            if (!link) return;
            const address = host.querySelector('[data-block-id="venue-address"]');
            const name = host.querySelector('[data-block-id="venue-name"]');
            // Keep the previous route while the corresponding field is being edited.
            if (!address || !name) return;
            const target = address?.textContent.trim() || name.textContent.trim().replace(/\s+/g, ' ');
            const href = `https://yandex.ru/maps/?text=${encodeURIComponent(target)}`;
            if (link.getAttribute('href') !== href) link.setAttribute('href', href);
        }
        syncRoute();
        new MutationObserver(() => { render(); syncRoute(); }).observe(host, {childList:true,characterData:true,subtree:true});
    }

    function prepareFirstDance(root) {
        const host = root.querySelector('.first-dance');
        if (!host || host.dataset.recordReady) return;
        host.dataset.recordReady = 'true';
        const rsvp = host.querySelector('#rsvpForm');
        const attendingFields = rsvp?.querySelector('.fd-attending-fields');
        if (attendingFields) {
            const syncAttendance = () => {
                const declined = rsvp.querySelector('[name="attendance"]:checked')?.value === 'no';
                attendingFields.hidden = declined;
                attendingFields.querySelectorAll('input,select,textarea').forEach(field => { field.disabled = declined; });
            };
            rsvp.addEventListener('change', syncAttendance);
            syncAttendance();
        }

        let renderedNames = '';
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
        const motion = host.querySelector('.fd-motion');
        const audio = host.querySelector('.fd-audio');
        const trigger = host.querySelector('.fd-record-trigger');
        const status = host.querySelector('.fd-audio-status');
        const spin = host.querySelector('.fd-record-spin');
        let playerError = false;
        function setPaused(paused) {
            host.classList.toggle('fd-paused', paused);
            const label = paused ? (audio ? 'Включить музыку' : 'Включить вращение пластинки') : (audio ? 'Приостановить музыку' : 'Приостановить вращение пластинки');
            [motion,trigger].filter(Boolean).forEach(button => {
                button.setAttribute('aria-pressed', String(!paused));
                button.setAttribute('aria-label', label);
            });
            spin.style.animationPlayState = paused || reduced.matches ? 'paused' : 'running';
            if (status && !playerError) {
                const message = paused ? 'Нажмите на диск' : 'Lovely Piano Song';
                if (status.textContent !== message) status.textContent = message;
            }
        }
        setPaused(audio ? true : reduced.matches);
        async function togglePlayer() {
            if (!audio) { setPaused(!host.classList.contains('fd-paused')); return; }
            if (!audio.paused) { audio.pause(); return; }
            playerError = false;
            if (status) status.textContent = 'Загрузка музыки…';
            try { await audio.play(); }
            catch {
                playerError = true;
                setPaused(true);
                if (status) status.textContent = 'Не удалось включить музыку. Нажмите ещё раз.';
            }
        }
        motion.addEventListener('click', togglePlayer);
        trigger?.addEventListener('click', togglePlayer);
        if (audio) {
            audio.volume = .35;
            audio.addEventListener('play', () => setPaused(false));
            audio.addEventListener('pause', () => setPaused(true));
            audio.addEventListener('error', () => {
                playerError = true;
                setPaused(true);
                if (status) status.textContent = 'Музыка недоступна. Попробуйте ещё раз.';
            });
            host.querySelector('.fd-record-stage').addEventListener('click', event => {
                if (event.target.closest('.fd-record-trigger, .editor-container')) return;
                if (!document.body.classList.contains('editor-page')) togglePlayer();
            });
            // Editing names or the date should stop both the record and sound.
            if (document.body.classList.contains('editor-page')) {
                host.querySelector('.fd-record-stage').addEventListener('pointerdown', event => {
                    if (event.target.closest('[data-block-id], [data-fd-edit-date]')) audio.pause();
                });
            }
        }
        reduced.addEventListener('change', () => setPaused(audio ? audio.paused : reduced.matches));
        function render() {
            const names = host.querySelector('[data-block-id="hero-names"]');
            if (names) {
                const value = names.textContent.trim().replace(/\s+/g, ' ');
                if (value !== renderedNames) {
                    renderedNames = value;
                    names.setAttribute('aria-label', value);
                    const letters = Array.from(value);
                    const fragment = document.createDocumentFragment();
                    letters.forEach((letter, index) => {
                        const angle = -190 + 100 * index / Math.max(1, letters.length - 1);
                        const radians = angle * Math.PI / 180;
                        const span = document.createElement('span');
                        span.textContent = letter;
                        span.setAttribute('aria-hidden', 'true');
                        span.style.left = `${50 + 39 * Math.cos(radians)}%`;
                        span.style.top = `${50 + 39 * Math.sin(radians)}%`;
                        span.style.transform = `translate(-50%,-50%) rotate(${angle + 90}deg)`;
                        span.style.fontSize = `${Math.min(4.4, 108 / Math.max(1,letters.length))}cqi`;
                        fragment.append(span);
                    });
                    names.replaceChildren(fragment);
                }
            }
            const source = host.querySelector('[data-block-id="hero-date"]');
            const wedding = host.querySelector('[data-block-id="wedding-date"]');
            const display = host.querySelector('.fd-record-date');
            if (!source || !wedding || !display) return;
            const months = ['января','февраля','марта','апреля','мая','июня','июля','августа','сентября','октября','ноября','декабря'];
            const match = source.textContent.trim().toLowerCase().match(/^(\d{1,2})\s+([а-я]+)\s+(\d{4})$/);
            if (!match || !months.includes(match[2])) return;
            const day = Number(match[1]), month = months.indexOf(match[2]), year = Number(match[3]);
            const date = new Date(year,month,day,12);
            if (date.getDate() !== day || date.getMonth() !== month) return;
            const iso = `${year}-${String(month+1).padStart(2,'0')}-${String(day).padStart(2,'0')}`;
            if (wedding.textContent !== iso) wedding.textContent = iso;
            const label = `${String(day).padStart(2,'0')}.${String(month+1).padStart(2,'0')}.${year}`;
            if (display.textContent !== label) display.textContent = label;
            display.dateTime = iso;
            const link = host.querySelector('[data-fd-route]');
            const address = host.querySelector('[data-block-id="venue-address"]');
            const venue = host.querySelector('[data-block-id="venue-name"]');
            if (link && address && venue) {
                const destination = address.textContent.trim() || venue.textContent.trim();
                const href = `https://yandex.ru/maps/?text=${encodeURIComponent(destination)}`;
                if (link.getAttribute('href') !== href) link.setAttribute('href',href);
            }
        }
        render();
        new MutationObserver(render).observe(host, {childList:true,characterData:true,subtree:true});
        if (document.body.classList.contains('editor-page')) {
            const display = host.querySelector('[data-fd-edit-date]');
            display.setAttribute('role','button');display.tabIndex = 0;
            display.title = 'Изменить дату свадьбы';
            function editDate(event) {
                event.stopPropagation();
                if (host.querySelector('input[type="date"]')) return;
                const source = host.querySelector('[data-block-id="hero-date"]');
                source.click();
                const input = host.querySelector('input[type="date"]');
                if (input) input.value = host.querySelector('[data-block-id="wedding-date"]').textContent.trim();
            }
            display.addEventListener('click',editDate);
            display.addEventListener('keydown', event => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); editDate(event); } });
        }
    }

    function prepareEmeraldGarden(root) {
        const host = root.querySelector('.emerald-garden');
        if (!host || host.dataset.gardenReady) return;
        host.dataset.gardenReady = 'true';
        const date = host.querySelector('[data-block-id="hero-date"]');
        const iso = host.querySelector('[data-block-id="wedding-date"]');
        const names = host.querySelector('[data-block-id="hero-names"]');
        const months = ['января','февраля','марта','апреля','мая','июня','июля','августа','сентября','октября','ноября','декабря'];
        let lastNames = '';
        function sync() {
            const match = date.textContent.trim().toLowerCase().match(/^(\d{1,2})\s+([а-я]+)\s+(\d{4})$/);
            if (match && months.includes(match[2])) {
                const month = months.indexOf(match[2]);
                const value = new Date(Number(match[3]), month, Number(match[1]), 12);
                if (value.getDate() === Number(match[1]) && value.getMonth() === month) {
                    const text = `${match[3]}-${String(month + 1).padStart(2,'0')}-${match[1].padStart(2,'0')}`;
                    if (iso.textContent !== text) iso.textContent = text;
                    date.setAttribute('datetime', text);
                }
            }
            if (names.querySelector('input,textarea')) return;
            const text = names.textContent;
            if (text === lastNames) return;
            lastNames = text;
            const parts = text.split('\n');
            const people = text.trim().split(/\s+/).filter(word => !['и','&','•'].includes(word.toLowerCase()));
            const monogram = host.querySelector('.eg-monogram');
            if (monogram && people.length > 1) monogram.textContent = `${people[0][0].toUpperCase()} & ${people.at(-1)[0].toUpperCase()}`;
            names.replaceChildren();
            parts.forEach((part,index) => {
                if (index) names.appendChild(document.createTextNode('\n'));
                const span = document.createElement('span');
                span.textContent = part;
                if (part.trim().toLowerCase() === 'и') span.className = 'eg-name-and';
                names.appendChild(span);
            });
        }
        sync();
        const observer = new MutationObserver(sync);
        [date,names].forEach(el => observer.observe(el,{childList:true,characterData:true,subtree:true}));
        // The shared countdown picker edits the ISO field; keep the cover date in sync.
        new MutationObserver(() => {
            const match = iso.textContent.trim().match(/^(\d{4})-(\d{2})-(\d{2})$/);
            if (!match || date.querySelector('input')) return;
            const month = Number(match[2]) - 1;
            const value = new Date(Number(match[1]), month, Number(match[3]), 12);
            if (value.getMonth() !== month || value.getDate() !== Number(match[3])) return;
            const text = `${Number(match[3])} ${months[month]} ${match[1]}`;
            if (date.textContent !== text) date.textContent = text;
            date.setAttribute('datetime', match[0]);
            if (window.editorReady) window.editor?.saveDraft();
        }).observe(iso,{childList:true,characterData:true,subtree:true});
        if (document.body.classList.contains('editor-page')) {
            host.querySelectorAll('.eg-countdown-number').forEach(number => {
                number.tabIndex = 0;
                number.setAttribute('role','button');
                number.setAttribute('aria-label','Изменить дату свадьбы');
                number.addEventListener('keydown', event => {
                    if (event.key === 'Enter' || event.key === ' ') {
                        event.preventDefault();
                        number.click();
                    }
                });
            });
        }
    }

    function prepareRoseManuscript(root) {
        const host = root.querySelector('.rose-manuscript');
        const source = host?.querySelector('[data-block-id="hero-date"]');
        const iso = host?.querySelector('[data-block-id="wedding-date"]');
        const display = host?.querySelector('[data-rp-edit-date]');
        if (!source || !iso || !display || host.dataset.dateReady) return;
        host.dataset.dateReady = 'true';
        const months = ['января','февраля','марта','апреля','мая','июня','июля','августа','сентября','октября','ноября','декабря'];
        function renderDate() {
            const match = source.textContent.trim().toLowerCase().match(/^(\d{1,2})\s+([а-я]+)\s+(\d{4})$/);
            if (!match || !months.includes(match[2])) return;
            const month = months.indexOf(match[2]);
            const date = new Date(Number(match[3]),month,Number(match[1]),12);
            if (date.getMonth() !== month || date.getDate() !== Number(match[1])) return;
            const day = match[1].padStart(2,'0'), mm = String(month + 1).padStart(2,'0');
            const value = `${match[3]}-${mm}-${day}`;
            const label = `${day}.${mm}.${match[3]}`;
            if (display.textContent !== label) display.textContent = label;
            if (iso.textContent !== value) {
                iso.textContent = value;
                if (window.editorReady) window.editor?.saveDraft();
            }
            display.setAttribute('datetime',value);
            source.setAttribute('datetime',value);
        }
        renderDate();
        new MutationObserver(renderDate).observe(source,{childList:true,characterData:true,subtree:true});
        if (document.body.classList.contains('editor-page')) {
            display.setAttribute('role','button');
            display.tabIndex = 0;
            display.title = 'Изменить дату свадьбы';
            const edit = event => {
                event.preventDefault(); event.stopPropagation();
                if (host.querySelector('input[type="date"]')) return;
                source.click();
                const input = host.querySelector('input[type="date"]');
                if (input) input.value = iso.textContent.trim();
            };
            display.addEventListener('click',edit);
            display.addEventListener('keydown',event => {
                if (event.key === 'Enter' || event.key === ' ') edit(event);
            });
        }
    }

    function prepareBurgundySilkReveal(host) {
        if (document.body.classList.contains('editor-page') || !('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        const sections = host.querySelectorAll(
            '.bs-letter-copy, .bs-letter-flower, .bs-event-summary, .bs-letter-signature, .bs-calendar-column, ' +
            '.bs-countdown-cards, .bs-desktop-program-title, .bs-timeline .timeline-time, .bs-timeline .timeline-content, ' +
            '.bs-venue h2, .bs-venue-details, .bs-venue-photo, .bs-rsvp-copy, ' +
            '.bs-finale-photo, .bs-farewell'
        );
        const observer = new IntersectionObserver(entries => {
            for (const entry of entries) {
                if (!entry.isIntersecting) continue;
                entry.target.classList.remove('bs-reveal-pending');
                observer.unobserve(entry.target);
            }
        }, { rootMargin: '0px 0px -10% 0px', threshold: 0.01 });
        for (const section of sections) {
            const bounds = section.getBoundingClientRect();
            if (bounds.bottom > 0 && bounds.top < window.innerHeight * 0.9) continue;
            section.classList.add('bs-reveal', 'bs-reveal-pending');
            observer.observe(section);
        }
    }

    function prepareBurgundySilk(root) {
        const host = root.querySelector('.burgundy-silk');
        if (!host || host.dataset.ready) return;
        host.dataset.ready = 'true';
        const gate = host.querySelector('.bs-envelope-gate');
        const sheet = host.querySelector('.bs-sheet');
        const openEnvelope = gate?.querySelector('.bs-envelope-open');
        if (gate && sheet && openEnvelope && !document.body.classList.contains('editor-page') && !location.hash) {
            gate.hidden = false;
            sheet.inert = true;
            document.body.classList.add('bs-envelope-locked');
            openEnvelope.focus({ preventScroll: true });
            openEnvelope.addEventListener('click', () => {
                openEnvelope.disabled = true;
                gate.classList.add('is-opening');
                const delay = matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 900;
                setTimeout(() => {
                    gate.hidden = true;
                    sheet.inert = false;
                    document.body.classList.remove('bs-envelope-locked');
                    sheet.focus({ preventScroll: true });
                }, delay);
            }, { once: true });
        }
        prepareBurgundySilkReveal(host);
        host.querySelector('.bs-quick-rsvp')?.addEventListener('click', event => {
            if (document.body.classList.contains('editor-page')) return;
            const reply = host.querySelector('.bs-reply');
            if (!reply) return;
            event.preventDefault();
            reply.open = true;
            reply.scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
        });
        if(document.body.classList.contains('editor-page')) {
            const reply=host.querySelector('.bs-reply');
            if(reply) reply.open=true;
        }
        const source = host.querySelector('[data-block-id="hero-date"]');
        const iso = host.querySelector('[data-block-id="wedding-date"]');
        const months = ['января','февраля','марта','апреля','мая','июня','июля','августа','сентября','октября','ноября','декабря'];
        let calendarDate = '';
        function syncDate() {
            if (source.querySelector('input')) return;
            const match = source.textContent.trim().toLowerCase().match(/^(\d{1,2})\s+([а-я]+)\s+(\d{4})$/);
            if (!match || !months.includes(match[2])) return;
            const month = months.indexOf(match[2]);
            const date = new Date(Number(match[3]),month,Number(match[1]),12);
            if(date.getMonth()!==month || date.getDate()!==Number(match[1])) return;
            const value = `${match[3]}-${String(month+1).padStart(2,'0')}-${match[1].padStart(2,'0')}`;
            if(iso.textContent!==value) iso.textContent=value;
            source.setAttribute('datetime',value);
            source.setAttribute('data-date-numeric',`${match[1].padStart(2,'0')} · ${String(month+1).padStart(2,'0')} · ${match[3]}`);
            const summary = host.querySelector('[data-bs-date-summary]');
            if(summary && summary.dataset.date !== value) {
                summary.dataset.date=value;
                summary.setAttribute('aria-label',source.textContent.trim());
                const parts=[['day',String(Number(match[1]))],['month',months[month]],['year',match[3]]];
                summary.replaceChildren(...parts.map(([kind,text])=>{
                    const part=document.createElement('span');
                    part.className='bs-summary-'+kind;
                    part.textContent=text;
                    return part;
                }));
            }
            const calendar = host.querySelector('.bs-calendar-days');
            if(calendar && calendarDate !== value) {
                calendarDate = value;
                const monthNames = ['Январь','Февраль','Март','Апрель','Май','Июнь','Июль','Август','Сентябрь','Октябрь','Ноябрь','Декабрь'];
                host.querySelector('[data-bs-month]').textContent = monthNames[month];
                host.querySelector('[data-bs-year]').textContent = match[3];
                host.querySelector('[data-bs-calendar-note]').textContent = `${Number(match[1])} ${months[month]} — наш особенный день`;
                calendar.parentElement.setAttribute('aria-label',`Календарь: ${monthNames[month]} ${match[3]}. Свадьба ${source.textContent.trim()}`);
                calendar.replaceChildren();
                const monday = new Date(date);
                monday.setDate(date.getDate() - (date.getDay()+6)%7);
                for(let index=0;index<7;index++) {
                    const day = new Date(monday); day.setDate(monday.getDate()+index);
                    const cell = document.createElement('span');
                    cell.textContent = day.getDate();
                    if(day.getTime()===date.getTime()) {
                        cell.className='bs-chosen-day';
                        cell.setAttribute('aria-label',source.textContent.trim()+' — день свадьбы');
                    }
                    calendar.append(cell);
                }
                requestAnimationFrame(alignDateArrow);
            }
        }
        const timeline = host.querySelector('.bs-timeline');
        const thread = host.querySelector('.bs-timeline-thread');
        const dateArrow = host.querySelector('.bs-date-arrow');
        let refreshArrowDrawing = () => {};
        if (!document.body.classList.contains('editor-page') && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
            const paths = [dateArrow?.querySelector('path'), thread?.querySelector('path')];
            paths.forEach(path => {
                if (!path) return;
                path.setAttribute('pathLength', '1');
                path.style.strokeDasharray = '1';
                path.style.transition = 'stroke-dashoffset 450ms cubic-bezier(.22, .61, .36, 1)';
            });
            let scheduled = false;
            const drawOnScroll = () => {
                scheduled = false;
                const edge = window.innerHeight * .8;
                const day = host.querySelector('.bs-chosen-day')?.getBoundingClientRect();
                const first = timeline?.querySelector('.timeline-time')?.getBoundingClientRect();
                if (paths[0] && day && first) {
                    const progress = Math.max(0, Math.min(1, (edge - day.bottom) / Math.max(1, first.top - day.bottom)));
                    paths[0].style.strokeDashoffset = String(1 - progress);
                }
                if (paths[1] && thread) {
                    const box = thread.getBoundingClientRect();
                    const distance = matchMedia('(min-width:900px)').matches ? Math.min(box.height, window.innerHeight * .4) : box.height;
                    const progress = Math.max(0, Math.min(1, (edge - box.top) / Math.max(1, distance)));
                    paths[1].style.strokeDashoffset = String(1 - progress);
                    const heart = thread.querySelector('.bs-timeline-heart');
                    if (heart) heart.style.opacity = String(Math.max(0, Math.min(1, (progress - .9) * 10)));
                }
            };
            const requestDraw = () => { if (!scheduled) { scheduled = true; requestAnimationFrame(drawOnScroll); } };
            refreshArrowDrawing = requestDraw;
            window.addEventListener('scroll', requestDraw, { passive: true });
            window.addEventListener('resize', requestDraw, { passive: true });
            requestDraw();
        }
        function alignDateArrow() {
            if (!dateArrow) return;
            const path = dateArrow.querySelector('path');
            const selectedDay = host.querySelector('.bs-chosen-day');
            const firstTime = host.querySelector('.bs-timeline .timeline-time');
            const frame = dateArrow.getBoundingClientRect();
            if (!selectedDay || !firstTime || !frame.width || !frame.height) {
                path.removeAttribute('d');
                return;
            }

            const day = selectedDay.getBoundingClientRect();
            const time = firstTime.getBoundingClientRect();
            const startX = day.left + day.width / 2 - frame.left;
            const startY = day.bottom - frame.top + 5;
            const endX = time.left + time.width / 2 - frame.left;
            const endY = time.top - frame.top - 8;
            const dx = endX - startX;
            const dy = endY - startY;
            const controlX = endX - dx * .3;
            const controlY = endY - dy * .15;
            const angle = Math.atan2(endY - controlY, endX - controlX);
            const headX = endX - Math.cos(angle) * 11;
            const headY = endY - Math.sin(angle) * 11;
            const wingX = Math.sin(angle) * 4;
            const wingY = Math.cos(angle) * 4;
            dateArrow.setAttribute('viewBox', `0 0 ${frame.width} ${frame.height}`);
            path.setAttribute('d',
                `M${startX} ${startY} C${startX} ${startY + dy * .8} ${controlX} ${controlY} ${endX} ${endY} ` +
                `M${headX + wingX} ${headY - wingY} L${endX} ${endY} ` +
                `L${headX - wingX} ${headY + wingY}`);
            refreshArrowDrawing();
        }
        const countdownCards = host.querySelector('.bs-countdown-cards');
        // Anchor the cord to the actual holes, including each tag's small rotation.
        function alignCountdownCord() {
            const cord = countdownCards?.querySelector('.bs-countdown-thread');
            if (!cord) return;
            const box = cord.getBoundingClientRect();
            if (!box.width || !box.height) return;
            const holes = [...countdownCards.querySelectorAll('.bs-thread-hole')].map(hole => {
                const rect = hole.getBoundingClientRect();
                return { x: rect.left + rect.width / 2 - box.left, y: rect.top + rect.height / 2 - box.top };
            });
            if (holes.length !== 4) return;
            // The cord passes through the top of each short metal ring.
            const anchors = holes.map(hole => ({ x: hole.x, y: hole.y - 25 }));
            const [first, second, third, last] = anchors;
            const sag = box.width < 400 ? 12 : 18;
            const heart = box.width < 400 ? 10 : 14;
            const x = (second.x + third.x) / 2;
            const y = (second.y + third.y) / 2 + sag / 2;
            const paths = [
                `M0 ${first.y - 12} Q${first.x / 2} ${first.y + 6} ${first.x} ${first.y}`,
                `Q${(first.x + second.x) / 2} ${(first.y + second.y) / 2 + sag} ${second.x} ${second.y}`,
                `Q${(second.x + x) / 2} ${y} ${x} ${y}`,
                `C${x - heart / 2} ${y - heart * .6} ${x - heart * 1.2} ${y - heart} ${x - heart} ${y - heart * 1.5}`,
                `C${x - heart * .8} ${y - heart * 2.2} ${x - heart * .2} ${y - heart * 2.1} ${x} ${y - heart * 1.5}`,
                `C${x + heart * .3} ${y - heart * 2.2} ${x + heart} ${y - heart * 2.1} ${x + heart} ${y - heart * 1.5}`,
                `C${x + heart * 1.1} ${y - heart} ${x + heart * .4} ${y - heart * .5} ${x} ${y}`,
                `Q${(x + third.x) / 2} ${y} ${third.x} ${third.y}`,
                `Q${(third.x + last.x) / 2} ${(third.y + last.y) / 2 + sag} ${last.x} ${last.y}`,
                `Q${(last.x + box.width) / 2} ${last.y + 6} ${box.width} ${last.y - 12}`
            ];
            cord.setAttribute('viewBox', `0 0 ${box.width} ${box.height}`);
            cord.querySelector('path').setAttribute('d', paths.join(' '));
        }
        function alignThread() {
            alignDateArrow();
            alignCountdownCord();
            if(!timeline || !thread) return;
            const box = thread.parentElement.getBoundingClientRect();
            if(!box.width || !box.height) return;
            thread.setAttribute('viewBox',`0 0 ${box.width} ${box.height}`);
            let heart = thread.querySelector('.bs-timeline-heart');
            if (!heart) {
                heart = document.createElementNS('http://www.w3.org/2000/svg', 'path');
                heart.setAttribute('class', 'bs-timeline-heart');
                thread.append(heart);
            }
            const markers = Array.from(timeline.querySelectorAll('.timeline-time')).map(el=>el.getBoundingClientRect());
            const paths=[];
            if(matchMedia('(min-width:900px)').matches) {
                heart.setAttribute('d', '');
                markers.forEach((rect,index)=>{
                    const next=markers[index+1]; if(!next) return;
                    const x=rect.left-box.left+rect.width/2, y=rect.bottom-box.top+rect.height*.19;
                    const endX=next.left-box.left+next.width/2, endY=next.bottom-box.top+next.height*.19;
                    const dx=(endX-x)/3;
                    const curve=index%2 ? 19 : -27;
                    paths.push(`M${x} ${y} C${x+dx} ${y+curve} ${endX-dx} ${endY-curve} ${endX} ${endY}`);
                });
                thread.querySelector('path').setAttribute('d',paths.join(' '));
                return;
            }
            markers.forEach((rect,index)=>{
                const x=rect.left-box.left+rect.width/2;
                const y=rect.bottom-box.top+rect.height*.19;
                const next=markers[index+1];
                if(next){
                    const endX=next.left-box.left+next.width/2;
                    const endY=next.top-box.top-18;
                    const mid=(y+endY)/2;
                    paths.push(`M${x} ${y} C${x} ${mid} ${endX} ${mid} ${endX} ${endY}`);
                } else {
                    const endX=Math.min(box.width-42,box.width-x), endY=Math.max(y+120,box.height-78);
                    paths.push(`M${x} ${y} C${x} ${y+24} ${endX} ${endY-24} ${endX} ${endY}`);
                    heart.setAttribute('d', `M${endX} ${endY} C${endX-32} ${endY-35} ${endX-64} ${endY+8} ${endX} ${endY+58} C${endX+64} ${endY+8} ${endX+32} ${endY-35} ${endX} ${endY} Z`);
                }
            });
            thread.querySelector('path').setAttribute('d',paths.join(' '));
        }
        if(timeline){
            timeline.addEventListener('transitionend', event => {
                if (event.propertyName === 'translate' && event.target.classList.contains('timeline-time')) alignThread();
            });
            const observer = new ResizeObserver(alignThread);
            observer.observe(timeline);
            if (countdownCards) observer.observe(countdownCards);
            if (dateArrow) observer.observe(dateArrow.parentElement);
            new MutationObserver(()=>requestAnimationFrame(alignThread)).observe(timeline,{childList:true,subtree:true,characterData:true});
            document.fonts?.ready.then(alignThread);
            requestAnimationFrame(alignThread);
        }
        const signature = host.querySelector('[data-block-id="signature"]');
        if(signature) {
            const tidySignature=()=>{
                if(signature.querySelector('input,textarea')) return;
                const text=signature.textContent.replace(/\s*[♡♥❤]\s*$/u,'');
                if(signature.textContent!==text) signature.textContent=text;
            };
            tidySignature();
            new MutationObserver(tidySignature).observe(signature,{childList:true,subtree:true,characterData:true});
        }
        function syncVenue() {
            for(const [id,attribute] of [['venue-name','data-bs-summary-venue'],['venue-address','data-bs-summary-address']]) {
                const source=host.querySelector(`[data-block-id="${id}"]`);
                const mirror=host.querySelector(`[${attribute}]`);
                if(source && mirror && !source.querySelector('input,textarea')) mirror.textContent=source.textContent.trim();
            }
            const address=host.querySelector('[data-block-id="venue-address"]');
            const link=host.querySelector('[data-venue-route]');
            if(address && link && !address.querySelector('input,textarea')) link.href='https://yandex.ru/maps/?text='+encodeURIComponent(address.textContent.trim());
        }
        syncVenue();
        for(const id of ['venue-name','venue-address']) {
            const source=host.querySelector(`[data-block-id="${id}"]`);
            if(source) new MutationObserver(syncVenue).observe(source,{childList:true,subtree:true,characterData:true});
        }
        syncDate();
        new MutationObserver(syncDate).observe(source,{childList:true,subtree:true,characterData:true});
        // The countdown date picker and the cover edit the same wedding date.
        new MutationObserver(() => {
            const match = iso.textContent.trim().match(/^(\d{4})-(\d{2})-(\d{2})$/);
            if (!match || source.querySelector('input')) return;
            const month = Number(match[2]) - 1;
            const value = new Date(Number(match[1]), month, Number(match[3]), 12);
            if (value.getMonth() !== month || value.getDate() !== Number(match[3])) return;
            const text = `${Number(match[3])} ${months[month]} ${match[1]}`;
            if (source.textContent !== text) source.textContent = text;
            if (window.editorReady) window.editor?.saveDraft();
        }).observe(iso, { childList: true, characterData: true, subtree: true });

        // Count down to the editable event start time, rather than midday.
        const startTime = host.querySelector('[data-block-id="event-start-time"]');
        const syncCountdownTime = () => {
            const time = startTime.textContent.trim();
            iso.dataset.countdownTime = /^(?:[01]\d|2[0-3]):[0-5]\d$/.test(time) ? `${time}:00` : '16:00:00';
        };
        syncCountdownTime();
        new MutationObserver(syncCountdownTime).observe(startTime, {
            childList: true, characterData: true, subtree: true
        });
        if (document.body.classList.contains('editor-page')) {
            host.querySelectorAll('.bs-countdown-number').forEach(number => {
                number.tabIndex = 0;
                number.setAttribute('role', 'button');
                number.setAttribute('aria-label', 'Изменить дату свадьбы');
                number.addEventListener('keydown', event => {
                    if (event.key === 'Enter' || event.key === ' ') {
                        event.preventDefault();
                        number.click();
                    }
                });
            });
        }

        host.querySelector('.bs-save-date').addEventListener('click',event=>{
            if(document.body.classList.contains('editor-page')) return;
            event.preventDefault();
            const day = iso.textContent.trim().replaceAll('-','');
            const escape = value => value.replace(/\\/g,'\\\\').replace(/\n/g,'\\n').replace(/[,;]/g,'\\$&');
            const names = host.querySelector('[data-block-id="hero-names"]').textContent.trim();
            const content=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Vibe//Wedding//RU','BEGIN:VEVENT','UID:burgundy-'+day+'@vibe.local','DTSTAMP:'+new Date().toISOString().replace(/[-:]/g,'').replace(/\.\d{3}/,''),'DTSTART;VALUE=DATE:'+day,'SUMMARY:'+escape(names+' — свадьба'),'END:VEVENT','END:VCALENDAR',''].join('\r\n');
            const url=URL.createObjectURL(new Blob([content],{type:'text/calendar;charset=utf-8'}));
            const link=document.createElement('a');link.href=url;link.download='wedding.ics';link.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
        });
    }

    window.bindTemplateBlocks = function (templateId, root = document) {
        if (templateId === 'template_19') prepareBurgundySilk(root);
        if (templateId === 'template_18') prepareRoseManuscript(root);
        if (templateId === 'template_17') prepareEmeraldGarden(root);
        if (templateId === 'template_16') prepareFirstDance(root);
        if (templateId === 'template_15') {
            prepareBlackSatinEnvelope(root);
            prepareBlackSatin(root);
        }
        if (templateId === 'template_14') prepareLoveFrames(root);
        if (templateId === 'template_6') prepareLumiere(root);
        if (templateId === 'template_7') prepareRose(root);
        if (templateId === 'template_9') prepareBotanic(root);
        if (templateId === 'template_10') prepareEditorial(root);
        if (templateId === 'template_11') prepareMikhailSofia(root);
        if (templateId === 'template_12') prepareAtelier(root);
        if (templateId === 'template_13') prepareWatercolorFrame(root);

        if (!['template_6', 'template_7', 'template_9', 'template_10', 'template_11', 'template_12', 'template_13'].includes(templateId)) return;
        Object.entries(requiredDefaults).forEach(([blockId, value]) => ensureBlock(root, blockId, value));
    };

    // Templates are inserted with innerHTML, so their relative asset URLs would
    // otherwise resolve against /editor or /invite. Only local relative paths
    // are rebased; external URLs are left untouched.
    window.rebaseTemplateAssets = function (documentFragment, templateUrl) {
        const baseUrl = new URL('.', new URL(templateUrl, window.location.origin));
        const rebase = value => {
            if (!value || !value.startsWith('./')) return value;
            const resolved = new URL(value, baseUrl);
            return resolved.pathname + resolved.search + resolved.hash;
        };

        documentFragment.querySelectorAll('[src], link[href]').forEach(element => {
            const attribute = element.hasAttribute('src') ? 'src' : 'href';
            const value = element.getAttribute(attribute);
            const rebased = rebase(value);
            if (rebased !== value) element.setAttribute(attribute, rebased);
        });
        documentFragment.querySelectorAll('[srcset]').forEach(element => {
            const value = element.getAttribute('srcset');
            const rebased = value.split(',').map(part => {
                const [url, descriptor] = part.trim().split(/\s+/, 2);
                return [rebase(url), descriptor].filter(Boolean).join(' ');
            }).join(', ');
            element.setAttribute('srcset', rebased);
        });
        documentFragment.querySelectorAll('style').forEach(style => {
            style.textContent = style.textContent.replace(
                /url\((['"]?)(\.\/[^)'"\s]+)\1\)/g,
                (match, quote, url) => `url(${quote}${rebase(url)}${quote})`,
            );
        });
    };
})();
