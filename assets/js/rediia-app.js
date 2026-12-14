/* ==========================================================================
   LÓGICA INTERACTIVA DEL PORTAL INSTITUCIONAL REDIIA · UNED COSTA RICA (v3.0)
   Arquitectura multipágina · Sin uso de innerHTML (CSP estricta script-src 'self')
   Rutas públicas ASCII limpias y catálogo documental auditado
   ========================================================================== */
(function () {
    'use strict';

    function announceStatus(msg) {
        var live = document.getElementById('a11y-live-region');
        if (!live) return;
        live.textContent = '';
        window.setTimeout(function () {
            live.textContent = msg;
        }, 30);
    }

    function copyTextSafe(text, onSuccess) {
        if (navigator.clipboard && window.isSecureContext) {
            navigator.clipboard.writeText(text).then(onSuccess).catch(function () {
                fallbackCopy(text, onSuccess);
            });
        } else {
            fallbackCopy(text, onSuccess);
        }
    }

    function fallbackCopy(text, onSuccess) {
        try {
            var ta = document.createElement('textarea');
            ta.value = text;
            ta.setAttribute('readonly', '');
            ta.style.position = 'fixed';
            ta.style.opacity = '0';
            document.body.appendChild(ta);
            ta.select();
            document.execCommand('copy');
            document.body.removeChild(ta);
            onSuccess();
        } catch (err) {
            // Silenciar si el navegador bloquea el portapapeles
        }
    }

    // 1. BASE DE DATOS FACTUAL DEL REPOSITORIO OFICIAL REDIIA (4 CATEGORÍAS)
    // Categorías: acuerdos | vicerrectorias | nacional | mundial
    var documentosRedIIA = [
        // --- ACUERDOS UNED (CU, CONRE, CETIC relacionados con RedIIA) ---
        {
            id: 'doc-politica-2025',
            cat: 'acuerdos',
            type: 'pdf',
            tag: 'Acuerdo CU-2025-385A · Consejo Universitario',
            title: 'Política Institucional de Inteligencia Artificial en la UNED (2025)',
            url: 'documentos/politica-institucional-ia-uned-2025.pdf',
            meta: '04 de setiembre de 2025 · Consejo Universitario UNED (Sesión 3088-2025, Art. IV, Inc. 7 · CU-2025-385A)',
            summary: 'Instrumento normativo institucional superior que establece los principios orientadores, los 9 principios éticos específicos de IA para la UNED (modelo RAFTS y principios institucionales), los objetivos generales y la gobernanza distribuida mediante la creación de la RedIIA y sus 5 funciones claves.',
            bullets: [
                'Define los 9 principios éticos específicos de IA en su orden oficial: Integridad compartida, Supervisión humana, Equidad/igualdad/inclusión territorial, Transparencia y declaración, Sostenibilidad integral, Pensamiento crítico y reflexivo, Seguridad y protección de datos e información, Autonomía universitaria y libertad de cátedra, y Creatividad.',
                'Crea la Red Institucional de Inteligencia Artificial (RedIIA) como red flexible y adaptativa bajo modelos de holocracia y redarquía, con 5 fines y funciones específicas.',
                'Abarca las 5 áreas sustantivas de la UNED: docencia a distancia (incluida producción de materiales), investigación, extensión universitaria y vinculación territorial, vida estudiantil y gestión administrativa.'
            ]
        },
        {
            id: 'doc-acuerdo-cr-1136-2026',
            cat: 'acuerdos',
            type: 'pdf',
            tag: 'Acuerdo CONRE · CR-1136-2026',
            title: 'Acuerdo del Consejo de Rectoría CR-1136-2026 sobre la propuesta de ruta de trabajo de RedIIA',
            url: 'documentos/acuerdo-conre-cr-1136-2026.pdf',
            meta: '07 de setiembre de 2026 (comunicado 11 setiembre 2026) · Consejo de Rectoría UNED (Sesión 2461-2026, Art. I, Inc. 18)',
            summary: 'Acuerdo firme del Consejo de Rectoría que da por recibida la propuesta de ruta de trabajo de la RedIIA, la remite a las vicerrectorías y dependencias para observaciones y reconoce la naturaleza colaborativa y articuladora de las redes institucionales.',
            bullets: [
                'Da por recibida la nota remitida el 30 de julio / 3 de agosto de 2026 (REF.CONRE.1108-2026) con la propuesta de ruta de trabajo de la RedIIA.',
                'Solicita a las vicerrectorías y dependencias formular observaciones y encomienda a RedIIA sistematizarlas para remitir una versión revisada al CONRE.',
                'Reconoce expresamente que las redes institucionales funcionan como espacios de construcción colaborativa, diálogo, articulación y generación de acuerdos dentro de las competencias de cada instancia.'
            ]
        },
        {
            id: 'doc-propuesta-conre-2026',
            cat: 'acuerdos',
            type: 'pdf',
            tag: 'Ruta de Trabajo remitida a CONRE · REF.CONRE.1108-2026',
            title: 'Propuesta de Ruta de Trabajo de la RedIIA remitida al Consejo de Rectoría (30 julio 2026)',
            url: 'documentos/propuesta-ruta-trabajo-rediia-conre-2026.pdf',
            meta: '30 de julio de 2026 · Red Institucional de Inteligencia Artificial (RedIIA) · En revisión por observaciones de vicerrectorías (CR-1136-2026)',
            summary: 'Propuesta inicial de ruta de trabajo para el primer año de operación de la RedIIA elevada al Consejo de Rectoría. Conforme al acuerdo firme CR-1136-2026, este documento se encuentra en proceso de incorporación de observaciones de las vicerrectorías para su valoración y eventual aprobación.',
            bullets: [
                'Plantea el carácter consultivo, recomendatorio y articulador de la RedIIA, sin crear nuevas unidades administrativas ni sustituir competencias de las vicerrectorías.',
                'Propone líneas iniciales de acción en guías, protocolos, entorno controlado de pruebas (Nodo Sandbox) y articulación interáreas.',
                'Debe leerse en conjunto con el acuerdo firme CR-1136-2026 del Consejo de Rectoría.'
            ]
        },

        // --- VICERRECTORÍAS (por Vicerrectoría, solo documentos vinculados con RedIIA) ---
        {
            id: 'doc-marco-docencia',
            cat: 'vicerrectorias',
            type: 'pdf',
            tag: 'Vicerrectoría de Docencia · Mayo 2026',
            title: 'Marco de Aplicación para el Uso Pedagógico, Ético y Responsable de la IA en la Docencia',
            url: 'documentos/marco-aplicacion-ia-docencia-uned-2026.pdf',
            meta: 'Mayo 2026 · Vicerrectoría de Docencia UNED (REF.CONRE.665-2026 / ViD 316-2026)',
            summary: 'Instrumento normativo y pedagógico emitido por la Vicerrectoría de Docencia a partir de la Política Institucional de IA de la UNED. Orienta el diseño curricular, la mediación pedagógica a distancia, la evaluación de los aprendizajes y la declaración transparente de uso.',
            bullets: [
                'Clasifica pedagógicamente el uso de IA en cuatro niveles: accesorio, relevante permitido con condiciones, sustantivo condicionado y no permitido.',
                'Establece la intencionalidad pedagógica como criterio central antes de autorizar o restringir herramientas de IA en una asignatura.',
                'Resguarda la privacidad estudiantil y prohíbe exigir el ingreso de datos personales sensibles en plataformas comerciales externas.'
            ]
        },
        {
            id: 'doc-guia-docentes',
            cat: 'vicerrectorias',
            type: 'pdf',
            tag: 'Vicerrectoría de Docencia · Guía Profesorado',
            title: 'Guía Operativa para Personas Profesoras sobre Uso de IA en la UNED',
            url: 'documentos/guia-operativa-docentes-ia-uned-2026.pdf',
            meta: 'Mayo 2026 · Vicerrectoría de Docencia UNED',
            summary: 'Instrumento práctico para cátedras y personas tutoras que traduce el Marco de Aplicación de Docencia en pautas concretas para orientaciones académicas, rúbricas, evaluación auténtica y acompañamiento estudiantil.',
            bullets: [
                'Ofrece pautas y niveles claros de uso de IA para comunicar explícitamente en las orientaciones académicas de cada asignatura.',
                'Orienta sobre el diseño de evaluaciones centradas en el proceso, el pensamiento crítico y la aplicación contextualizada.',
                'Promueve la transparencia recíproca mediante la declaración explícita cuando se emplea IA en el apoyo a materiales didácticos.'
            ]
        },
        {
            id: 'doc-guia-estudiantes',
            cat: 'vicerrectorias',
            type: 'pdf',
            tag: 'Vicerrectoría de Docencia · Guía Estudiantado',
            title: 'Guía para Personas Estudiantes sobre Uso Ético y Responsable de la IA',
            url: 'documentos/guia-estudiantes-ia-uned-2026.pdf',
            meta: 'Mayo 2026 · Vicerrectoría de Docencia UNED',
            summary: 'Guía formativa dirigida a la población estudiantil de la UNED sobre cómo emplear herramientas de Inteligencia Artificial de manera ética, transparente y crítica sin sustituir el aprendizaje propio.',
            bullets: [
                'Explica cómo verificar información y fuentes para prevenir errores o invenciones generadas por sistemas algorítmicos.',
                'Orienta sobre cómo declarar y referenciar explícitamente el uso de herramientas de IA en trabajos académicos conforme al principio de integridad compartida.',
                'Clarifica prácticas de apoyo legítimo frente a conductas contrarias a la integridad académica.'
            ]
        },

        // --- CONTEXTO NACIONAL (ENIA, leyes vigentes y convenios; sin proyectos de ley) ---
        {
            id: 'doc-enia-micitt',
            cat: 'nacional',
            type: 'pdf',
            tag: 'Contexto Nacional · ENIA · MICITT',
            title: 'Plan de Acción de la Estrategia Nacional de Inteligencia Artificial (ENIA 2025)',
            url: 'documentos/plan-accion-enia-micitt-2025.pdf',
            meta: 'Agosto 2025 · Ministerio de Ciencia, Innovación, Tecnología y Telecomunicaciones (MICITT), Costa Rica',
            summary: 'Instrumento de nivel meso de gobernanza de la Inteligencia Artificial en Costa Rica, citado explícitamente como referencia fundamental en la Política Institucional de IA de la UNED.',
            bullets: [
                'Establece prioridades nacionales en talento humano, adopción ética, infraestructura digital y gobernanza pública de la IA.',
                'Articula esfuerzos entre instituciones públicas, universidades estatales, sector productivo y ciudadanía.',
                'Sirve como marco nacional de alineación para las acciones de vinculación e impacto social de la UNED.'
            ]
        },

        // --- CONTEXTO MUNDIAL (UNESCO, Ley de IA de la UE, OCDE) ---
        {
            id: 'doc-unesco-2022',
            cat: 'mundial',
            type: 'external',
            tag: 'Contexto Mundial · UNESCO',
            title: 'Recomendación sobre la Ética de la Inteligencia Artificial (UNESCO)',
            url: 'https://www.unesco.org/es/artificial-intelligence/recommendation-ethics',
            org: 'Organización de las Naciones Unidas para la Educación, la Ciencia y la Cultura (UNESCO)',
            meta: 'Adoptada en noviembre 2021 · Publicada en 2022 · Referente macro citado en la Política de IA UNED',
            summary: 'Primer instrumento normativo mundial sobre la ética de la Inteligencia Artificial aprobado por unanimidad por los Estados miembros de la UNESCO. Constituye la primera referencia macro de la Política Institucional de Inteligencia Artificial de la UNED.',
            bullets: [
                'Establece valores y principios universales centrados en los derechos humanos, la equidad, la transparencia, la supervisión humana y la sostenibilidad ambiental.',
                'Propone áreas de acción política en educación, investigación, gobernanza de datos, comunicación e información.',
                'Respalda el pronunciamiento conjunto ICDE–UNESCO–Globethics (2024) sobre el futuro de la educación superior a distancia con IA.'
            ]
        },
        {
            id: 'doc-eu-ai-act',
            cat: 'mundial',
            type: 'external',
            tag: 'Contexto Mundial · Unión Europea',
            title: 'Reglamento (UE) 2024/1689 — Ley de Inteligencia Artificial de la Unión Europea (EU AI Act)',
            url: 'https://eur-lex.europa.eu/eli/reg/2024/1689/oj',
            org: 'Parlamento Europeo y Consejo de la Unión Europea (EUR-Lex)',
            meta: 'Publicado en el Diario Oficial de la Unión Europea el 12 de julio de 2024 · Vigencia progresiva 2024–2027',
            summary: 'Primer marco jurídico integral de alcance regional que regula los sistemas de Inteligencia Artificial según un enfoque basado en niveles de riesgo, obligaciones de transparencia, supervisión humana y espacios controlados de pruebas (sandboxes regulatorios).',
            bullets: [
                'Clasifica los usos de IA según riesgo (inaceptable, alto riesgo, obligaciones de transparencia y riesgo mínimo), incluyendo salvaguardas específicas en el ámbito educativo.',
                'Establece requisitos de alfabetización en IA, gobernanza de datos, trazabilidad y supervisión humana efectiva.',
                'Sirve como referente internacional comparado para el diseño de salvaguardas y entornos controlados de experimentación.'
            ]
        },
        {
            id: 'doc-ocde-ia',
            cat: 'mundial',
            type: 'external',
            tag: 'Contexto Mundial · OCDE',
            title: 'Principios de la OCDE sobre la Inteligencia Artificial (Actualización 2024)',
            url: 'https://oecd.ai/en/ai-principles',
            org: 'Organización para la Cooperación y el Desarrollo Económicos (OCDE)',
            meta: 'Adoptados en 2019 y actualizados en mayo de 2024 · Estándar internacional vinculante para países miembros (Costa Rica)',
            summary: 'Estándar intergubernamental de referencia para una Inteligencia Artificial innovadora, confiable y respetuosa de los derechos humanos y los valores democráticos, relevante para Costa Rica como país miembro de la OCDE.',
            bullets: [
                'Define cinco principios basados en valores: crecimiento inclusivo y sostenibilidad, derechos humanos y valores democráticos, transparencia y explicabilidad, robustez/seguridad y rendición de cuentas.',
                'Incorpora la actualización 2024 frente a sistemas de IA generativa y de propósito general, privacidad, integridad de la información y propiedad intelectual.',
                'Provee recomendaciones de políticas públicas sobre inversión en investigación, ecosistemas digitales, desarrollo de capacidades y cooperación internacional.'
            ]
        }
    ];

    function initRepositorio() {
        var docListEl = document.getElementById('visor-doc-list');
        if (!docListEl) return;

        var searchInput = document.getElementById('doc-search-input');
        var catBtns = document.querySelectorAll('.visor-cat-btn');
        var allCatBtn = document.querySelector('.visor-cat-btn[data-cat="all"]');
        var activeTitleEl = document.getElementById('visor-active-title');
        var openBtnEl = document.getElementById('visor-open-btn');
        var downloadBtnEl = document.getElementById('visor-download-btn');
        var iframeBoxEl = document.getElementById('visor-iframe-box');
        var externalBoxEl = document.getElementById('visor-external-box');
        var externalOrgEl = document.getElementById('visor-external-org');
        var externalTitleEl = document.getElementById('visor-external-title');
        var externalMetaEl = document.getElementById('visor-external-meta');
        var externalLinkEl = document.getElementById('visor-external-link');
        var mobileNoteEl = document.getElementById('visor-mobile-note');
        var factualMetaEl = document.getElementById('informe-factual-meta');
        var factualSummaryEl = document.getElementById('informe-factual-summary');
        var factualBulletsEl = document.getElementById('informe-factual-bullets');

        if (allCatBtn) {
            allCatBtn.textContent = 'Todos (' + documentosRedIIA.length + ')';
        }

        // Permitir selección inicial por parámetro URL (?cat=... o ?doc=...)
        var params = new URLSearchParams(window.location.search);
        var paramCat = params.get('cat');
        var paramDoc = params.get('doc');
        var validCats = ['all', 'acuerdos', 'vicerrectorias', 'nacional', 'mundial'];
        var currentCat = validCats.indexOf(paramCat) !== -1 ? paramCat : 'all';
        var initialDoc = documentosRedIIA[0];

        if (paramDoc) {
            for (var i = 0; i < documentosRedIIA.length; i += 1) {
                if (documentosRedIIA[i].id === paramDoc) {
                    initialDoc = documentosRedIIA[i];
                    break;
                }
            }
        } else if (currentCat !== 'all') {
            for (var j = 0; j < documentosRedIIA.length; j += 1) {
                if (documentosRedIIA[j].cat === currentCat) {
                    initialDoc = documentosRedIIA[j];
                    break;
                }
            }
        }

        var currentDocId = initialDoc.id;

        function selectDocument(doc) {
            currentDocId = doc.id;
            if (activeTitleEl) activeTitleEl.textContent = doc.title;

            if (doc.type === 'external') {
                if (openBtnEl) {
                    openBtnEl.href = doc.url;
                    openBtnEl.textContent = 'Abrir fuente oficial';
                }
                if (downloadBtnEl) {
                    downloadBtnEl.setAttribute('hidden', '');
                }
                if (mobileNoteEl) {
                    mobileNoteEl.setAttribute('hidden', '');
                }
                if (iframeBoxEl) {
                    iframeBoxEl.textContent = '';
                    iframeBoxEl.setAttribute('hidden', '');
                }
                if (externalBoxEl) {
                    externalBoxEl.removeAttribute('hidden');
                }
                if (externalOrgEl) externalOrgEl.textContent = doc.org || doc.tag;
                if (externalTitleEl) externalTitleEl.textContent = doc.title;
                if (externalMetaEl) externalMetaEl.textContent = doc.meta;
                if (externalLinkEl) externalLinkEl.href = doc.url;
            } else {
                if (openBtnEl) {
                    openBtnEl.href = doc.url;
                    openBtnEl.textContent = 'Abrir en pestaña';
                }
                if (downloadBtnEl) {
                    downloadBtnEl.removeAttribute('hidden');
                    downloadBtnEl.href = doc.url;
                }
                if (mobileNoteEl) {
                    mobileNoteEl.removeAttribute('hidden');
                }
                if (externalBoxEl) {
                    externalBoxEl.setAttribute('hidden', '');
                }
                if (iframeBoxEl) {
                    iframeBoxEl.removeAttribute('hidden');
                    iframeBoxEl.textContent = '';
                    var newIframe = document.createElement('iframe');
                    newIframe.id = 'visor-pdf-iframe';
                    newIframe.src = doc.url;
                    newIframe.title = 'Visor PDF: ' + doc.title;
                    iframeBoxEl.appendChild(newIframe);
                }
            }

            if (factualMetaEl) factualMetaEl.textContent = doc.meta;
            if (factualSummaryEl) factualSummaryEl.textContent = doc.summary;
            if (factualBulletsEl) {
                factualBulletsEl.textContent = '';
                doc.bullets.forEach(function (b) {
                    var li = document.createElement('li');
                    li.textContent = b;
                    factualBulletsEl.appendChild(li);
                });
            }
            renderDocList();
            announceStatus('Documento seleccionado: ' + doc.title);
        }

        function renderDocList() {
            var query = ((searchInput && searchInput.value) || '').trim().toLowerCase();
            docListEl.textContent = '';
            var filtered = documentosRedIIA.filter(function (d) {
                var matchCat = currentCat === 'all' || d.cat === currentCat;
                var matchQuery = !query ||
                    d.title.toLowerCase().indexOf(query) !== -1 ||
                    d.tag.toLowerCase().indexOf(query) !== -1 ||
                    d.summary.toLowerCase().indexOf(query) !== -1;
                return matchCat && matchQuery;
            });

            if (filtered.length === 0) {
                var emptyMsg = document.createElement('p');
                emptyMsg.className = 'visor-empty-msg';
                emptyMsg.textContent = 'No se encontraron documentos con ese criterio.';
                docListEl.appendChild(emptyMsg);
                return;
            }

            filtered.forEach(function (doc) {
                var btn = document.createElement('button');
                btn.type = 'button';
                var isActive = doc.id === currentDocId;
                btn.className = 'visor-doc-item' + (isActive ? ' active' : '');
                if (isActive) {
                    btn.setAttribute('aria-current', 'true');
                }
                var tagSpan = document.createElement('span');
                tagSpan.className = 'doc-tag';
                tagSpan.textContent = doc.tag;
                var titleSpan = document.createElement('span');
                titleSpan.className = 'doc-title';
                titleSpan.textContent = doc.title;
                btn.appendChild(tagSpan);
                btn.appendChild(titleSpan);
                btn.addEventListener('click', function () {
                    selectDocument(doc);
                });
                docListEl.appendChild(btn);
            });
        }

        if (searchInput) {
            searchInput.addEventListener('input', renderDocList);
        }

        catBtns.forEach(function (btn) {
            var btnCat = btn.getAttribute('data-cat');
            if (btnCat === currentCat) {
                btn.classList.add('active');
                btn.setAttribute('aria-pressed', 'true');
            } else {
                btn.classList.remove('active');
                btn.setAttribute('aria-pressed', 'false');
            }
            btn.addEventListener('click', function () {
                catBtns.forEach(function (b) {
                    b.classList.remove('active');
                    b.setAttribute('aria-pressed', 'false');
                });
                btn.classList.add('active');
                btn.setAttribute('aria-pressed', 'true');
                currentCat = btn.getAttribute('data-cat');
                renderDocList();
                announceStatus('Categoría filtrada: ' + btn.textContent.trim());
            });
        });

        selectDocument(initialDoc);
    }

    function initCopyButtons() {
        var copyApaBtn = document.getElementById('copy-apa-btn');
        var apaTextEl = document.getElementById('apa-citation-text');
        if (copyApaBtn && apaTextEl) {
            copyApaBtn.addEventListener('click', function () {
                copyTextSafe(apaTextEl.textContent.trim(), function () {
                    copyApaBtn.textContent = 'Cita APA copiada';
                    announceStatus('Cita académica APA 7 copiada al portapapeles');
                    window.setTimeout(function () {
                        copyApaBtn.textContent = 'Copiar Cita APA 7';
                    }, 2600);
                });
            });
        }

        var copyEmailBtn = document.getElementById('copy-email-btn');
        if (copyEmailBtn) {
            copyEmailBtn.addEventListener('click', function () {
                copyTextSafe('rediia@uned.ac.cr', function () {
                    copyEmailBtn.textContent = 'Correo copiado';
                    announceStatus('Correo institucional rediia@uned.ac.cr copiado al portapapeles');
                    window.setTimeout(function () {
                        copyEmailBtn.textContent = 'Copiar correo';
                    }, 2600);
                });
            });
        }
    }

    function initMobileNav() {
        var mobileMenuBtn = document.getElementById('mobile-menu-toggle');
        var headerNav = document.getElementById('header-main-nav');
        if (!mobileMenuBtn || !headerNav) return;

        mobileMenuBtn.addEventListener('click', function () {
            var isOpen = headerNav.classList.toggle('mobile-open');
            mobileMenuBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
            mobileMenuBtn.setAttribute('aria-label', isOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación');
        });

        headerNav.querySelectorAll('a').forEach(function (link) {
            link.addEventListener('click', function () {
                if (headerNav.classList.contains('mobile-open')) {
                    headerNav.classList.remove('mobile-open');
                    mobileMenuBtn.setAttribute('aria-expanded', 'false');
                    mobileMenuBtn.setAttribute('aria-label', 'Abrir menú de navegación');
                }
            });
        });

        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape' && headerNav.classList.contains('mobile-open')) {
                headerNav.classList.remove('mobile-open');
                mobileMenuBtn.setAttribute('aria-expanded', 'false');
                mobileMenuBtn.setAttribute('aria-label', 'Abrir menú de navegación');
                mobileMenuBtn.focus();
            }
        });
    }

    function initApp() {
        initRepositorio();
        initCopyButtons();
        initMobileNav();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initApp);
    } else {
        initApp();
    }
})();
