/* =============================================
   SCRIPT PRINCIPAL - Página para Gaby
   ============================================= */

document.addEventListener('DOMContentLoaded', () => {

    // Detecta si la persona prefiere menos movimiento (accesibilidad)
    const prefiereMenosMovimiento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // ========== 0. SOBRE DE BIENVENIDA ==========
    const sobreOverlay = document.getElementById('sobreOverlay');
    const sobreBoton = document.getElementById('sobreBoton');

    function abrirSobre() {
        if (!sobreOverlay || sobreOverlay.classList.contains('abierto')) return;
        sobreOverlay.classList.add('abierto');
        document.body.classList.remove('pre-apertura');
        document.body.classList.add('post-apertura');
        // Arrancamos el typewriter y las partículas justo cuando se abre el sobre
        typeWriter();
        programarParticula();
        for (let i = 0; i < 5; i++) {
            setTimeout(crearParticula, i * 200);
        }
        setTimeout(() => {
            if (sobreOverlay.parentNode) sobreOverlay.remove();
        }, 800);
    }

    if (sobreBoton) {
        sobreBoton.addEventListener('click', abrirSobre);
        sobreBoton.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                abrirSobre();
            }
        });
    } else {
        // Si por alguna razón no existe el sobre, no bloqueamos la página
        document.body.classList.remove('pre-apertura');
    }

    // ========== 1. CURSOR PERSONALIZADO ==========
    const cursorHeart = document.getElementById('cursorHeart');
    let mouseX = 0, mouseY = 0;
    let cursorX = 0, cursorY = 0;
    const speed = 0.1; // suavizado

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    function animateCursor() {
        cursorX += (mouseX - cursorX) * speed;
        cursorY += (mouseY - cursorY) * speed;
        cursorHeart.style.left = cursorX + 'px';
        cursorHeart.style.top = cursorY + 'px';
        requestAnimationFrame(animateCursor);
    }
    animateCursor();

    // Ocultar cursor personalizado en táctil
    if ('ontouchstart' in window) {
        cursorHeart.style.display = 'none';
    }

    // ========== 2. PARTÍCULAS FLOTANTES ==========
    const particulasContainer = document.getElementById('particulasContainer');
    const emojis = ['❤️', '💛', '💖', '💝', '💗', '💕', '✨'];

    function crearParticula() {
        const particula = document.createElement('span');
        particula.className = 'particula-corazon';
        const emoji = emojis[Math.floor(Math.random() * emojis.length)];
        particula.textContent = emoji;
        const tamano = Math.floor(Math.random() * 18) + 14; // 14px a 32px
        const duracion = Math.random() * 7 + 5; // 5s a 12s
        const desplazamiento = Math.random() * 100 - 50; // -50px a 50px
        const left = Math.random() * 100; // 0% a 100%

        particula.style.setProperty('--tamano', tamano + 'px');
        particula.style.setProperty('--duracion', duracion + 's');
        particula.style.setProperty('--desplazamiento', desplazamiento + 'px');
        particula.style.left = left + '%';
        particula.style.fontSize = tamano + 'px';

        particulasContainer.appendChild(particula);

        particula.addEventListener('animationend', () => {
            particula.remove();
        });
    }

    // Crear partículas a intervalos aleatorios (se dispara desde abrirSobre)
    function programarParticula() {
        const intervalo = Math.random() * 500 + 600; // 600ms a 1100ms
        setTimeout(() => {
            crearParticula();
            programarParticula();
        }, intervalo);
    }

    // ========== 3. EFECTO TYPEWRITER ==========
    const typewriterEl = document.getElementById('typewriter');
    const frase = "Eres la personita más especial de mi universo... ✨";
    let index = 0;
    function typeWriter() {
        if (!typewriterEl) return;
        if (index < frase.length) {
            typewriterEl.textContent += frase.charAt(index);
            index++;
            setTimeout(typeWriter, prefiereMenosMovimiento ? 5 : 70);
        }
    }

    // ========== 4. PERGAMINOS Y MODAL ==========
    const pergaminos = document.querySelectorAll('.pergamino');
    const modalOverlay = document.getElementById('modalOverlay');
    const pergaminoTexto = document.getElementById('pergaminoTexto');
    const cerrarModalBtn = document.getElementById('cerrarModal');
    const contadorSpan = document.getElementById('pergaminosAbiertos');
    if (contadorSpan) {
        contadorSpan.setAttribute('aria-live', 'polite');
    }
    const confetiContainer = document.getElementById('confetiContainer');

    // Objeto con los 15 mensajes exactos
    const mensajesPergaminos = {
        1: "Tus ojitos lindos iluminan hasta el día más nublado. Cada vez que me miras, el mundo se detiene por completo. ✨",
        2: "Ese 15 de mayo el universo entero celebró. ¿Sabes por qué? Porque ese día nació la personita más especial que existe: tú, Gaby. 🎂",
        3: "Compartir los domingos de inglés contigo es mi momento favorito de toda la semana. El 'present perfect' nunca fue tan perfecto como cuando estás a mi lado. 📚",
        4: "Quisiera verte jugar fútbol acompañarte y llevarte tu juguito para que te hidrates :3. Eres la verdadera estrella de la cancha. ⚽💫",
        5: "Cada remate tuyo en vóley es un golpe directo y certero a mi corazón. Quisiera poder verte jugar amor :c . 🏐❤️",
        6: "Blanquita como la luna más radiante, bajita como el tesoro más valioso. Eres la combinación perfecta de todo lo bueno del mundo. 🤍",
        7: "Los tulipanes me recuerdan a ti: elegantes, coloridos, y capaces de alegrar cualquier jardín con solo existir. 🌷",
        8: "Los girasoles siempre buscan incansablemente al sol... y yo siempre te busco a ti, Gaby. Porque tú eres mi luz. 🌻☀️",
        9: "Un domingo cualquiera de inglés se convierte en el mejor día del mundo si sé que voy a verte. ✏️💛",
        10: "Si tuviera que elegir entre todos los idiomas del mundo, elegiría el tuyo: el idioma universal de tu sonrisa. No necesita traducción. 😊",
        11: "Eres pequeñita, pero llenas mi mundo entero sin dejar un solo espacio vacío. No necesitas alas para ser mi ángel. 🌟",
        12: "Tu cumpleaños debería ser declarado fiesta nacional. El 15 de mayo se volvió, oficialmente, mi día favorito de todo el año. 🎈🎉",
        13: "Contigo siento que ya lo he ganado todo, no me hace falta un trofeo para saber que ya soy un campeón🏆",
        14: "Tus ojitos son como dos estrellas que se escaparon del cielo solo para vivir en tu carita y hacer del mundo un lugar más bonito. 🌟👁️",
        15: "Este frasco guarda 15 razones por las que eres increíble... pero en realidad, tengo razones infinitas. Gracias por existir, Gaby. Te quiero muchísimo. 💕🏺"
    };

    // Seguimiento de pergaminos abiertos (Set para contar únicos)
    const pergaminosAbiertosSet = new Set();

    function actualizarContador() {
        contadorSpan.textContent = pergaminosAbiertosSet.size;
        if (pergaminosAbiertosSet.size === 15) {
            lanzarConfeti();
        }
    }

    // Abrir modal con mensaje
    function abrirModal(numero) {
        const mensaje = mensajesPergaminos[numero];
        if (!mensaje) return;
        pergaminoTexto.textContent = mensaje;
        modalOverlay.classList.add('activo');
        // Resetear animación de desenrollado (trigger reflow)
        const desenrollado = document.querySelector('.pergamino-desenrollado');
        desenrollado.style.transform = 'scaleX(0)';
        void desenrollado.offsetWidth; // reflow
        desenrollado.style.transform = 'scaleX(1)';
    }

    function cerrarModal() {
        modalOverlay.classList.remove('activo');
    }

    // Eventos de pergaminos
    function manejarAperturaPergamino(pergamino) {
        const numero = parseInt(pergamino.getAttribute('data-mensaje'));
        if (!numero) return;
        // Marcar como abierto si no lo estaba
        if (!pergaminosAbiertosSet.has(numero)) {
            pergaminosAbiertosSet.add(numero);
            pergamino.classList.add('abierto');
            actualizarContador();
        }
        abrirModal(numero);
    }

    pergaminos.forEach(pergamino => {
        // Accesibilidad: hacerlos operables por teclado, no solo con mouse
        pergamino.setAttribute('tabindex', '0');
        pergamino.setAttribute('role', 'button');
        const num = pergamino.getAttribute('data-mensaje');
        pergamino.setAttribute('aria-label', `Abrir mensaje número ${num} del frasco de recuerdos`);

        pergamino.addEventListener('click', () => manejarAperturaPergamino(pergamino));
        pergamino.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                manejarAperturaPergamino(pergamino);
            }
        });
    });

    // Cerrar modal con botón
    cerrarModalBtn.addEventListener('click', cerrarModal);

    // Cerrar modal al hacer clic fuera del pergamino
    modalOverlay.addEventListener('click', (e) => {
        if (e.target === modalOverlay) {
            cerrarModal();
        }
    });

    // Cerrar con tecla Escape
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modalOverlay.classList.contains('activo')) {
            cerrarModal();
        }
    });

    // ========== 5. CONFETI ==========
    function lanzarConfeti() {
        const colores = ['#D42027', '#FFFFFF', '#1A1A1A', '#F9D857', '#FFB6C1', '#F9A825', '#E74C3C'];
        const totalConfeti = prefiereMenosMovimiento ? 40 : 180;

        for (let i = 0; i < totalConfeti; i++) {
            setTimeout(() => {
                const confeti = document.createElement('div');
                confeti.className = 'confeti';
                const color = colores[Math.floor(Math.random() * colores.length)];
                const left = Math.random() * 100; // %
                const duracion = Math.random() * 3 + 2; // 2s a 5s
                const delay = Math.random() * 1.5; // 0s a 1.5s
                const esCirculo = Math.random() < 0.3; // 30% círculos

                confeti.style.left = left + '%';
                confeti.style.backgroundColor = color;
                confeti.style.animationDuration = duracion + 's';
                confeti.style.animationDelay = delay + 's';

                if (esCirculo) {
                    confeti.style.width = '8px';
                    confeti.style.height = '8px';
                    confeti.style.borderRadius = '50%';
                } else {
                    confeti.style.width = Math.random() * 8 + 6 + 'px'; // 6px a 14px
                    confeti.style.height = Math.random() * 6 + 4 + 'px'; // 4px a 10px
                }

                confetiContainer.appendChild(confeti);

                confeti.addEventListener('animationend', () => {
                    confeti.remove();
                });
            }, i * 8); // Esparcidos en el tiempo
        }
    }

    // ========== 6. INTERSECTION OBSERVER (SCROLL ANIMATIONS) ==========
    const elementosObservar = document.querySelectorAll('.card-especial, .flor, .tarjeta-cumple');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Para las tarjetas, ya tienen animación con delay aplicado vía CSS
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.2
    });

    elementosObservar.forEach(el => observer.observe(el));

    // ========== 7. EFECTO HOVER FLORES (ya manejado en CSS :hover) ==========

    // ========== 8. BARRA DE PROGRESO DE LECTURA ==========
    const barraProgreso = document.getElementById('barraProgreso');

    function actualizarBarraProgreso() {
        if (!barraProgreso) return;
        const alturaTotal = document.documentElement.scrollHeight - window.innerHeight;
        const progreso = alturaTotal > 0 ? (window.scrollY / alturaTotal) * 100 : 0;
        barraProgreso.style.width = progreso + '%';
    }

    // ========== 9. PUNTOS DE NAVEGACIÓN LATERAL ==========
    const puntosNav = document.querySelectorAll('.punto-nav');
    const seccionesNav = Array.from(puntosNav)
        .map(p => document.querySelector(p.getAttribute('href')))
        .filter(Boolean);

    const navObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const idActivo = entry.target.getAttribute('id');
                puntosNav.forEach(p => {
                    p.classList.toggle('activo', p.getAttribute('href') === '#' + idActivo);
                });
            }
        });
    }, { threshold: 0.4 });

    seccionesNav.forEach(seccion => navObserver.observe(seccion));

    // ========== 10. BOTÓN VOLVER ARRIBA ==========
    const volverArribaBtn = document.getElementById('volverArriba');

    function actualizarVolverArriba() {
        if (!volverArribaBtn) return;
        volverArribaBtn.classList.toggle('visible', window.scrollY > window.innerHeight * 0.6);
    }

    if (volverArribaBtn) {
        volverArribaBtn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: prefiereMenosMovimiento ? 'auto' : 'smooth' });
        });
    }

    // Un solo listener de scroll para todo lo que depende del scroll
    window.addEventListener('scroll', () => {
        actualizarBarraProgreso();
        actualizarVolverArriba();
    }, { passive: true });
    actualizarBarraProgreso();
    actualizarVolverArriba();

    // ========== 11. VELA DE CUMPLEAÑOS INTERACTIVA ==========
    const pastelitoBoton = document.getElementById('pastelitoBoton');
    const llamaVela = document.getElementById('llamaVela');
    const pastelitoInstruccion = document.getElementById('pastelitoInstruccion');
    let velaSoplada = false;

    if (pastelitoBoton && llamaVela) {
        pastelitoBoton.addEventListener('click', () => {
            if (velaSoplada) return;
            velaSoplada = true;
            llamaVela.classList.add('apagada');
            pastelitoBoton.classList.add('soplado');
            if (pastelitoInstruccion) {
                pastelitoInstruccion.textContent = 'Deseo pedido... espero que se cumpla, Gaby. 🤍';
            }
            // Un puñado de corazones para celebrar el deseo
            for (let i = 0; i < 8; i++) {
                setTimeout(crearParticula, i * 80);
            }
        });
    }

    // ========== 12. BOTÓN "ENVIARTE UN BESO" ==========
    const botonBeso = document.getElementById('botonBeso');
    if (botonBeso) {
        const textoOriginal = botonBeso.textContent;
        botonBeso.addEventListener('click', () => {
            for (let i = 0; i < 12; i++) {
                setTimeout(crearParticula, i * 60);
            }
            botonBeso.textContent = '¡Beso enviado! 💕';
            botonBeso.disabled = true;
            setTimeout(() => {
                botonBeso.textContent = textoOriginal;
                botonBeso.disabled = false;
            }, 2500);
        });
    }

    // ========== 13. INICIALIZACIÓN ADICIONAL ==========
    // Asegurar que el modal esté cerrado al cargar
    cerrarModal();
});