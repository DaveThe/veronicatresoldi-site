// Mobile Navigation Toggle with touch support
const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');
// Sotto questa larghezza il menu diventa "a hamburger" e compare la barra in basso.
// Stesso valore delle regole "max-width: 1199px" in styles.css.
const mobileNav = window.matchMedia('(max-width: 1199px)');

if (navToggle && navMenu) {
    let touchStartX = 0;
    let touchEndX = 0;

    // Click/touch toggle
    navToggle.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        const isActive = navMenu.classList.contains('active');
        navMenu.classList.toggle('active');
        navToggle.setAttribute('aria-expanded', !isActive);
    });

    // Touch gestures for swipe to close
    navMenu.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    navMenu.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    }, { passive: true });

    function handleSwipe() {
        const swipeThreshold = 50;
        const swipeDistance = touchEndX - touchStartX;

        // Swipe left to close (if menu is open)
        if (swipeDistance < -swipeThreshold && navMenu.classList.contains('active')) {
            navMenu.classList.remove('active');
            navToggle.setAttribute('aria-expanded', 'false');
        }
    }

    // Close mobile menu when clicking on a link (but not if it's a dropdown toggle)
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            if (mobileNav.matches) {
                // If it's a dropdown parent, don't close the whole menu
                if (link.parentElement.classList.contains('dropdown')) {
                    return;
                }
                navMenu.classList.remove('active');
                navToggle.setAttribute('aria-expanded', 'false');
            }
        });
    });

    // Close mobile menu when clicking outside or pressing Escape
    document.addEventListener('click', (e) => {
        if (mobileNav.matches && navMenu.classList.contains('active')) {
            if (!navToggle.contains(e.target) && !navMenu.contains(e.target)) {
                navMenu.classList.remove('active');
                navToggle.setAttribute('aria-expanded', 'false');
            }
        }
    });

    // Close on Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && navMenu.classList.contains('active')) {
            navMenu.classList.remove('active');
            navToggle.setAttribute('aria-expanded', 'false');
            navToggle.focus();
        }
    });
}

// Dropdown menu for mobile
const dropdowns = document.querySelectorAll('.dropdown');
dropdowns.forEach(dropdown => {
    const dropdownLink = dropdown.querySelector('.nav-link');
    dropdownLink.addEventListener('click', (e) => {
        if (mobileNav.matches) {
            e.preventDefault();
            const isActive = dropdown.classList.contains('active');
            dropdown.classList.toggle('active');
            dropdownLink.setAttribute('aria-expanded', !isActive);
        }
    });

    // Computer: il sottomenu si apre con il mouse o con il focus da tastiera (regole CSS).
    // Qui aria-expanded segue lo stato, ed Esc lo chiude senza spostare il focus.
    const setExpanded = (open) => {
        if (!mobileNav.matches) dropdownLink.setAttribute('aria-expanded', open);
    };
    dropdown.addEventListener('mouseenter', () => setExpanded(true));
    dropdown.addEventListener('mouseleave', () => {
        dropdown.classList.remove('dismissed');
        setExpanded(dropdown.contains(document.activeElement));
    });
    dropdown.addEventListener('focusin', () => {
        if (!dropdown.classList.contains('dismissed')) setExpanded(true);
    });
    dropdown.addEventListener('focusout', (e) => {
        if (!dropdown.contains(e.relatedTarget)) {
            dropdown.classList.remove('dismissed');
            setExpanded(false);
        }
    });
    dropdown.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !mobileNav.matches) {
            dropdown.classList.add('dismissed');
            setExpanded(false);
            dropdownLink.focus();
        }
    });
});

// FAQ Accordion
const faqQuestions = document.querySelectorAll('.faq-question');

faqQuestions.forEach(question => {
    question.addEventListener('click', () => {
        const faqItem = question.closest('.faq-item');
        const isActive = faqItem.classList.contains('active');

        // Close all FAQ items
        document.querySelectorAll('.faq-item').forEach(item => {
            item.classList.remove('active');
            item.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
        });

        // Open clicked item if it wasn't active
        if (!isActive) {
            faqItem.classList.add('active');
            question.setAttribute('aria-expanded', 'true');
        }
    });
});

// Animazione di ingresso allo scorrimento (elementi .reveal)
// La classe "js" su <html> li nasconde finché non stanno per entrare nello schermo.
// Se la classe è già stata tolta (script arrivato tardi, vedi _includes/head.html) i contenuti
// sono visibili e non si fa nulla.
const revealElements = document.querySelectorAll('.reveal');

if (document.documentElement.classList.contains('js') && 'IntersectionObserver' in window) {
    window.revealReady = true;
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                revealObserver.unobserve(entry.target);
            }
        });
    }, {
        // Parte poco prima che l'elemento entri nello schermo: niente fasce vuote durante lo scorrimento
        threshold: 0,
        rootMargin: '0px 0px 15% 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));
} else {
    document.documentElement.classList.remove('js');
}

// Navbar background on scroll
const navbar = document.querySelector('.navbar');

if (navbar) {
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
}

// Global Interactive Quiz Injection & Logic
const DOCTOLIB_URL = 'https://www.doctolib.it/neuropsicomotricista/muggio/veronica-tresoldi/booking?source=external_referral&utm_campaign=quiz&utm_medium=referral&utm_source=veronica-tresoldi-website-button';

// Conteggio eventi GoatCounter (attivo solo se lo script statistiche è caricato)
function trackEvent(name, title) {
    if (window.goatcounter && window.goatcounter.count) {
        window.goatcounter.count({ path: name, title: title || name, event: true });
    }
}
document.addEventListener('DOMContentLoaded', () => {
    // Quiz Data Configuration
    const quizContent = {
        checklists: {
            '0-2': [
                "Sembra muoversi meno dei coetanei (fatica a rotolare, strisciare o stare seduto)",
                "Usa prevalentemente una sola mano o è goffo nell'afferrare piccoli oggetti",
                "Aggancia poco il mio sguardo quando giochiamo o quando lo chiamo",
                "Fatica a incuriosirsi agli oggetti o tende a lanciarli senza esplorarli",
                "Mostra crisi intense di fronte a piccoli cambiamenti o interruzioni",
                "È molto sensibile a rumori, luci o contatto fisico (reagisce con forte fastidio)"
            ],
            '3-5': [
                "Inciampa spesso, cade facilmente o ha paura di salire sulle giostre",
                "Fa fatica a impugnare matite e pennarelli o evita di disegnare",
                "Non gioca ancora a \"fare finta di...\" (es. dar da mangiare alla bambola)",
                "Fatica molto a rispettare le piccole regole quotidiane o i turni di gioco",
                "Esprime la frustrazione con crisi emotive intense e difficili da gestire",
                "Si stanca velocemente o non riesce a stare seduto per brevi attività"
            ],
            '6+': [
                "Perde spesso il filo del discorso o dimentica/perde il materiale scolastico",
                "Sembra \"maldestro\" negli sport o nei giochi di coordinazione complessi",
                "Vive con forte ansia o rabbia le situazioni in cui non riesce subito bene (bassa tolleranza alla frustrazione)",
                "Fatica a rispettare le regole dei giochi strutturati o le indicazioni dell'adulto",
                "Fatica a mantenere l'attenzione su un compito per il tempo richiesto",
                "La scrittura è disordinata, lenta o lamenta dolore alla mano mentre scrive",
                "Ha difficoltà a organizzare lo spazio sul foglio o a pianificare i compiti"
            ]
        },
        expectations: [
            {
                text: "Capire se queste fatiche sono tappe dello sviluppo o se serve un intervento",
                type: "valutazione",
                label: "Valutazione" // Short label for summary
            },
            {
                text: "Iniziare un percorso specifico per aiutare mio figlio a superare queste difficoltà",
                type: "trattamento",
                label: "Terapia"
            },
            {
                text: "Avere strategie pratiche per gestire meglio queste situazioni (regole, crisi, quotidianità) a casa",
                type: "supporto",
                label: "Supporto Genitoriale"
            }
        ],
        results: {
            'valutazione': {
                title: "Valutazione Neuropsicomotoria",
                text: "È il punto di partenza fondamentale per comprendere a fondo le fatiche di tuo figlio. Attraverso l'osservazione nel gioco e prove specifiche, analizzerò le sue potenzialità e le aree di fragilità per capire se e come intervenire."
            },
            'trattamento': {
                title: "Trattamento Neuropsicomotorio",
                text: "Un percorso terapeutico personalizzato dove il gioco diventa lo strumento per superare le difficoltà motorie, relazionali, emotive o attentive, favorendo uno sviluppo armonico nel rispetto dei suoi tempi."
            },
            'supporto': {
                title: "Supporto Genitoriale",
                text: "Uno spazio dedicato a voi genitori per approfondire le dinamiche educative e ricevere strumenti concreti. L'obiettivo è supportarvi nel comprendere i bisogni di vostro figlio e migliorare la gestione del quotidiano."
            }
        }
    };

    // 1. Inserisce la finestra del quiz, su tutte le pagine (anche Contatti:
    //    lì le risposte finiscono direttamente nel modulo, vedi "result-cta")
    {
        const quizHTML = `
            <div class="quiz-modal" id="quiz-modal" role="dialog" aria-modal="true" aria-labelledby="quiz-title">
                <div class="quiz-modal-content">
                    <button class="quiz-close" id="close-quiz" aria-label="Chiudi assistente"><span aria-hidden="true">&times;</span></button>
                    
                    <div id="quiz-inner-container">
                        <div class="quiz-progress" aria-hidden="true">
                            <div class="quiz-progress-bar" id="quiz-progress-bar"></div>
                        </div>

                        <h2 id="quiz-title" class="visually-hidden">Bussola Evolutiva - Assistente alla scelta del percorso</h2>

                        <!-- Step 1: Age Selection -->
                        <div class="quiz-step active" data-step="1">
                            <h3 class="quiz-question" tabindex="-1">Quanti anni ha il tuo bambino?</h3>
                            <div class="quiz-options">
                                <button class="quiz-option" data-age="0-2">
                                    <span class="icon" aria-hidden="true"><svg class="icon-svg" aria-hidden="true" focusable="false"><use href="/images/icons.svg#baby"></use></svg></span>
                                    <span>0 - 2 anni</span>
                                </button>
                                <button class="quiz-option" data-age="3-5">
                                    <span class="icon" aria-hidden="true"><svg class="icon-svg" aria-hidden="true" focusable="false"><use href="/images/icons.svg#child"></use></svg></span>
                                    <span>3 - 5 anni</span>
                                </button>
                                <button class="quiz-option" data-age="6+">
                                    <span class="icon" aria-hidden="true"><svg class="icon-svg" aria-hidden="true" focusable="false"><use href="/images/icons.svg#school"></use></svg></span>
                                    <span>Oltre i 6 anni</span>
                                </button>
                            </div>
                        </div>

                        <!-- Step 2: Dynamic Checklist (Multi-select) -->
                        <div class="quiz-step" data-step="2">
                            <h3 class="quiz-question" tabindex="-1">Seleziona ciò che noti (puoi sceglierne più di uno):</h3>
                            <div class="quiz-options" id="quiz-checklist-container">
                                <!-- Dynamic Content -->
                            </div>
                            <div class="quiz-navigation">
                                <button type="button" class="quiz-prev-btn" data-target="1">Indietro</button>
                                <button type="button" class="quiz-next-btn" id="step-2-next" disabled>Prosegui</button>
                            </div>
                        </div>

                        <!-- Step 3: Expectations -->
                        <div class="quiz-step" data-step="3">
                            <h3 class="quiz-question" tabindex="-1">In questo momento, di cosa senti di aver più bisogno?</h3>
                            <div class="quiz-options">
                                ${quizContent.expectations.map((exp, index) => `
                                    <button class="quiz-option" data-expectation-type="${exp.type}" data-expectation-label="${exp.label}">
                                        <span class="icon" aria-hidden="true"><svg class="icon-svg" aria-hidden="true" focusable="false"><use href="/images/icons.svg#chevron-right"></use></svg></span>
                                        <span style="font-size: 0.95rem;">${exp.text}</span>
                                    </button>
                                `).join('')}
                            </div>
                            <div class="quiz-navigation" style="justify-content: flex-start;">
                                <button type="button" class="quiz-prev-btn" data-target="2">Indietro</button>
                            </div>
                        </div>

                        <!-- Result -->
                        <div class="quiz-step" id="quiz-result">
                            <div class="quiz-result" style="text-align: center;">
                                <div id="result-content"></div>
                                <div class="cta-center quiz-result-ctas">
                                    <a class="btn btn-primary" id="result-doctolib" href="${DOCTOLIB_URL}" target="_blank" rel="noopener">
                                        <svg class="icon-svg" aria-hidden="true" focusable="false"><use href="/images/icons.svg#calendar-check"></use></svg> Prenota su Doctolib
                                    </a>
                                    <button class="btn btn-outline" id="result-cta">Preferisco scriverti prima</button>
                                </div>
                                <p style="font-size: 0.8rem; color: var(--text-light); margin-top: 20px; font-style: italic;">
                                    "I risultati di questo quiz sono indicativi e basati sulla tua osservazione. Non sostituiscono una valutazione clinica. Durante il nostro primo contatto verificheremo insieme il percorso più idoneo."
                                </p>
                                <div class="quiz-navigation quiz-navigation-start">
                                    <button type="button" class="quiz-prev-btn" data-target="3">Indietro</button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
        document.body.insertAdjacentHTML('beforeend', quizHTML);
        const openQuiz = initQuiz();

        // Tutti i pulsanti "Da dove inizio?" aprono lo stesso quiz: menu, primo schermo della home,
        // dopo i segnali, barra in basso. Nell'HTML sono "hidden": compaiono solo qui, quando il quiz esiste.
        document.querySelectorAll('[data-open-quiz]').forEach(btn => {
            btn.hidden = false;
            btn.addEventListener('click', () => {
                const source = btn.getAttribute('data-open-quiz') || 'pagina';
                trackEvent('quiz-aperto-' + source, 'Quiz aperto (' + source + ')');
                openQuiz(btn);
            });
        });
    }

    function initQuiz() {
        const quizModal = document.getElementById('quiz-modal');
        const innerContainer = document.getElementById('quiz-inner-container');
        const closeQuizBtn = document.getElementById('close-quiz');
        const steps = document.querySelectorAll('.quiz-step');
        const progressBar = document.getElementById('quiz-progress-bar');
        const resultStep = document.getElementById('quiz-result');
        const checklistContainer = document.getElementById('quiz-checklist-container');
        const step2NextBtn = document.getElementById('step-2-next');

        let currentStep = 0;
        let selections = {
            age: '',
            symptoms: [],
            expectationType: '',
            expectationLabel: ''
        };

        // Pulsante da cui il quiz è stato aperto: alla chiusura il focus torna lì
        let opener = null;

        // Tutto ciò che sta dietro la finestra (menu, pagina, footer, barra in basso)
        const background = () => Array.from(document.body.children)
            .filter(el => el !== quizModal && el.tagName !== 'SCRIPT');

        // Porta il focus sul titolo del passo: chi usa tastiera o lettore di schermo riparte da lì
        function focusHeading(step) {
            const heading = step.querySelector('.quiz-question, #result-content h3');
            if (heading) heading.focus();
        }

        function openQuiz(trigger) {
            opener = trigger || null;
            quizModal.classList.add('active');
            document.body.style.overflow = 'hidden';
            // Finché il quiz è aperto il resto della pagina non riceve focus né clic
            background().forEach(el => { el.inert = true; });
            resetQuiz();
            focusHeading(steps[0]);
        }

        const closeModal = () => {
            if (!quizModal.classList.contains('active')) return;
            quizModal.classList.remove('active');
            document.body.style.overflow = '';
            background().forEach(el => { el.inert = false; });
            if (opener && opener.getClientRects().length) opener.focus();
        };

        closeQuizBtn.addEventListener('click', closeModal);
        quizModal.addEventListener('click', (e) => {
            if (e.target === quizModal) closeModal();
        });
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && quizModal.classList.contains('active')) {
                e.preventDefault();
                closeModal();
            }
        });

        // Step navigation logic
        function goStep(stepIndex) {
            steps.forEach((step, index) => step.classList.toggle('active', index === stepIndex));
            currentStep = stepIndex;
            // Avanzamento: domanda 1 -> 33%, domanda 2 -> 66%, domanda 3 -> 100%
            progressBar.style.width = `${((currentStep + 1) / 3) * 100}%`;
            innerContainer.scrollTop = 0;
            focusHeading(steps[stepIndex]);
        }

        // Back Buttons
        document.querySelectorAll('.quiz-prev-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const target = parseInt(btn.getAttribute('data-target'));
                // Adjust for 0-index array (Step 1 is index 0)
                goStep(target - 1);
            });
        });

        // STEP 1: Age Selection
        document.querySelectorAll('[data-age]').forEach(btn => {
            btn.addEventListener('click', function () {
                selections.age = this.getAttribute('data-age');
                renderChecklist(selections.age);
                goStep(1); // Go to Step 2
            });
        });

        function checkboxIcon(checked) {
            const id = checked ? 'square-check' : 'square-regular';
            return `<svg class="icon-svg" aria-hidden="true" focusable="false"><use href="/images/icons.svg#${id}"></use></svg>`;
        }

        // Helper: Render Checklist for Step 2
        function renderChecklist(age) {
            checklistContainer.innerHTML = '';
            selections.symptoms = []; // Reset selected symptoms
            step2NextBtn.disabled = true; // Disable until selection made

            const items = quizContent.checklists[age] || [];
            items.forEach(itemText => {
                const btn = document.createElement('button');
                btn.className = 'quiz-option';
                btn.setAttribute('aria-pressed', 'false');
                btn.innerHTML = `
                    <span class="icon">${checkboxIcon(false)}</span>
                    <span>${itemText}</span>
                `;
                btn.addEventListener('click', () => toggleSymptom(btn, itemText));
                checklistContainer.appendChild(btn);
            });
        }

        // Checklist Selection Logic
        function toggleSymptom(btn, text) {
            btn.classList.toggle('selected');
            const selected = btn.classList.contains('selected');
            btn.setAttribute('aria-pressed', selected);
            btn.querySelector('.icon').innerHTML = checkboxIcon(selected);

            if (selected) {
                selections.symptoms.push(text);
            } else {
                selections.symptoms = selections.symptoms.filter(t => t !== text);
            }

            // Enable Next button if at least 1 is selected
            step2NextBtn.disabled = selections.symptoms.length === 0;
            step2NextBtn.innerText = selections.symptoms.length === 0 ? "Seleziona almeno un'opzione" : "Prosegui";
        }

        // STEP 2 Next Button
        step2NextBtn.addEventListener('click', () => {
            if (selections.symptoms.length > 0) {
                goStep(2); // Go to Step 3
            }
        });

        // STEP 3: Expectation Selection
        document.querySelectorAll('[data-expectation-type]').forEach(btn => {
            btn.addEventListener('click', function () {
                selections.expectationType = this.getAttribute('data-expectation-type');
                selections.expectationLabel = this.getAttribute('data-expectation-label');
                showResult();
            });
        });

        // Render Result
        function showResult() {
            progressBar.style.width = '100%';
            steps.forEach(s => s.classList.remove('active'));
            resultStep.classList.add('active');

            const resultData = quizContent.results[selections.expectationType];
            const resultContent = document.getElementById('result-content');

            resultContent.innerHTML = `
                <h3 tabindex="-1" style="margin-bottom:15px; color:var(--primary-color); font-size: 1.8rem;">${resultData.title}</h3>
                <p style="color:var(--text-light); line-height:1.6; font-size: 1.1rem;">${resultData.text}</p>
            `;
            innerContainer.scrollTop = 0;
            focusHeading(resultStep);

            document.getElementById('result-doctolib').onclick = () => trackEvent('quiz-doctolib', 'Quiz: Doctolib (' + resultData.title + ')');

            // Setup CTA
            const resultCta = document.getElementById('result-cta');
            resultCta.onclick = () => {
                // Build Detailed Summary
                const summary = [
                    `Età Bambino: ${selections.age}`,
                    `Osservazioni:`,
                    ...selections.symptoms.map(s => `- ${s}`),
                    `Obiettivo Genitore: ${selections.expectationLabel}`
                ].join('\n');

                trackEvent('quiz-contatto', 'Quiz: modulo contatti (' + resultData.title + ')');

                // Pagina Contatti: il modulo è già qui. Lo si compila subito, senza ricaricare la pagina.
                const formCard = document.querySelector('.contact-form-card');
                const contactForm = document.getElementById('contact-form');
                if (formCard && contactForm) {
                    fillContactForm(summary, resultData.title);
                    closeModal();
                    formCard.scrollIntoView({ block: 'start' });
                    // Computer: il cursore va nel primo campo. Telefono: il focus va sul modulo,
                    // così la tastiera non si apre da sola e non copre i campi.
                    const touch = window.matchMedia('(pointer: coarse)').matches;
                    const firstField = contactForm.querySelector('input:not([type="hidden"]), select, textarea');
                    if (touch || !firstField) {
                        contactForm.setAttribute('tabindex', '-1');
                        contactForm.focus({ preventScroll: true });
                    } else {
                        firstField.focus({ preventScroll: true });
                    }
                    return;
                }

                // Altre pagine: le risposte viaggiano fino alla pagina Contatti
                try {
                    localStorage.setItem('quizResult', summary);
                    localStorage.setItem('recommendedService', resultData.title);
                } catch (e) { /* storage non disponibile: si apre comunque il modulo */ }

                window.location.href = '/contatti-e-prenotazioni';
            };
        }

        function resetQuiz() {
            currentStep = 0;
            selections = { age: '', symptoms: [], expectationType: '', expectationLabel: '' };
            // Reset Progress Bar (si riparte dalla prima domanda di tre)
            progressBar.style.width = `${(1 / 3) * 100}%`;
            // Reset Active Step
            steps.forEach(s => s.classList.remove('active'));
            document.querySelector('[data-step="1"]').classList.add('active');
            innerContainer.scrollTop = 0;
        }

        return openQuiz;
    }

    // 2. Contact Form Pre-filling logic
    let quizResult = null;
    let recommendedService = null;
    try {
        quizResult = localStorage.getItem('quizResult');
        recommendedService = localStorage.getItem('recommendedService');
    } catch (e) { /* storage non disponibile */ }

    // Scrive nel modulo contatti le risposte del quiz e seleziona il servizio consigliato.
    // Il testo già scritto dal genitore resta; se il quiz viene rifatto, il riepilogo
    // precedente viene sostituito e non raddoppiato.
    let lastQuizBlock = '';

    function fillContactForm(summary, service) {
        const messageField = document.getElementById('message');
        const serviceField = document.getElementById('service');

        if (messageField) {
            const block = `Ho completato il test Bussola Evolutiva.\n\n${summary}\n\nVorrei maggiori dettagli su questo percorso.\n\n---\nI risultati di questo quiz sono indicativi e basati sulla tua osservazione. Non sostituiscono una valutazione clinica. Durante il nostro primo contatto verificheremo insieme il percorso più idoneo.`;
            let written = messageField.value;
            if (lastQuizBlock) written = written.replace(lastQuizBlock, '');
            written = written.trim();
            messageField.value = written ? written + '\n\n' + block : block;
            lastQuizBlock = block;
        }

        if (serviceField && service) {
            // I titoli del risultato ("Valutazione Neuropsicomotoria", "Trattamento Neuropsicomotorio",
            // "Supporto Genitoriale") corrispondono ai valori del menu a tendina del modulo.
            const val = service.toLowerCase();
            if (val.includes('valutazione')) serviceField.value = 'valutazione';
            else if (val.includes('trattamento')) serviceField.value = 'trattamento';
            else if (val.includes('supporto')) serviceField.value = 'supporto';
        }
    }

    // All'arrivo sulla pagina Contatti dopo il quiz fatto in un'altra pagina
    if (quizResult && (window.location.pathname.includes('contatti') || document.querySelector('.contact-form-card'))) {
        fillContactForm(quizResult, recommendedService);

        // Clean up
        try {
            localStorage.removeItem('quizResult');
            localStorage.removeItem('recommendedService');
        } catch (e) { /* storage non disponibile */ }
    }

    // 3. Invio del modulo contatti
    // Se nel sito è configurato "form_endpoint" (funzione che invia con Resend) si usa quello,
    // altrimenti si continua con EmailJS.
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const statusEl = document.getElementById('form-status');
        const originalBtnText = submitBtn.innerText;

        const setStatus = (type, html) => {
            statusEl.className = 'form-status form-status--' + type;
            statusEl.innerHTML = html;
        };

        contactForm.addEventListener('submit', function (event) {
            event.preventDefault();

            // Campo trappola compilato: è un bot, fingiamo che sia andato tutto bene
            if (contactForm.website && contactForm.website.value) {
                contactForm.reset();
                setStatus('success', 'Grazie! Il tuo messaggio è stato inviato.');
                return;
            }

            submitBtn.disabled = true;
            submitBtn.innerText = 'Invio in corso...';
            setStatus('info', '');

            const endpoint = contactForm.dataset.endpoint;
            const sending = endpoint
                ? fetch(endpoint, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(Object.fromEntries(new FormData(contactForm)))
                }).then((res) => {
                    if (!res.ok) throw new Error('Risposta ' + res.status);
                })
                : emailjs.sendForm('service_grl7mok', 'template_cgp5o94', this);

            sending
                .then(() => {
                    contactForm.reset();
                    submitBtn.innerText = 'Messaggio inviato!';
                    setStatus('success', 'Grazie! Il tuo messaggio è stato inviato correttamente. Ti risponderò il prima possibile.');
                    trackEvent('modulo-inviato', 'Modulo contatti inviato');
                    setTimeout(() => {
                        submitBtn.disabled = false;
                        submitBtn.innerText = originalBtnText;
                    }, 5000);
                }, (err) => {
                    console.error('Invio modulo non riuscito', err);
                    submitBtn.disabled = false;
                    submitBtn.innerText = originalBtnText;
                    setStatus('error', 'Non sono riuscita a inviare il messaggio. Riprova tra poco oppure scrivimi a ' +
                        '<a href="mailto:veronicatresoldi.tnpee@gmail.com">veronicatresoldi.tnpee@gmail.com</a> ' +
                        'o chiamami al <a href="tel:+393534325291">353 432 5291</a>.');
                });
        });
    }
});
