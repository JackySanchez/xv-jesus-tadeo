document.addEventListener('DOMContentLoaded', () => {
    const btnEnter = document.getElementById('btn-enter');
    const welcomeScreen = document.getElementById('welcome-screen');
    const bgAudio = document.getElementById('bg-audio');
    const musicToggle = document.getElementById('music-btn');
    const musicIcon = document.getElementById('music-icon');
    const musicStatus = document.querySelector('.music-status');

    function playAudio() {
        if (!bgAudio) return;
        bgAudio.volume = 1.0; 
        bgAudio.play().then(() => {
            if (musicIcon) musicIcon.className = "fa-solid fa-compact-disc fa-spin";
            if (musicStatus) musicStatus.textContent = 'MÚSICA: ON';
        }).catch(err => {
            console.log("Audio en espera de interacción: ", err);
        });
    }

    function pauseAudio() {
        if (!bgAudio) return;
        bgAudio.pause();
        if (musicIcon) musicIcon.className = "fa-solid fa-music";
        if (musicStatus) musicStatus.textContent = 'MÚSICA: OFF';
    }

    if (btnEnter && welcomeScreen) {
        btnEnter.addEventListener('click', () => {
            welcomeScreen.style.transition = 'opacity 0.6s ease';
            welcomeScreen.style.opacity = '0';
            setTimeout(() => welcomeScreen.style.display = 'none', 600);
            playAudio();
        });
    }

    if (musicToggle) {
        musicToggle.addEventListener('click', () => {
            if (bgAudio) bgAudio.paused ? playAudio() : pauseAudio();
        });
    }

    // === CUENTA REGRESIVA ===
    const targetDate = new Date('January 23, 2027 19:00:00').getTime();
    function updateCountdown() {
        const now = new Date().getTime();
        const difference = targetDate - now;
        if (difference < 0) {
            document.querySelector('.countdown-container').innerHTML = "<h3>¡LLEGÓ EL DÍA DEL JARIPEO!</h3>";
            return;
        }
        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((difference % (1000 * 60)) / 1000);

        const dEl = document.getElementById('days');
        const hEl = document.getElementById('hours');
        const mEl = document.getElementById('minutes');
        const sEl = document.getElementById('seconds');

        if (dEl) dEl.textContent = days < 10 ? '0' + days : days;
        if (hEl) hEl.textContent = hours < 10 ? '0' + hours : hours;
        if (mEl) mEl.textContent = minutes < 10 ? '0' + minutes : minutes;
        if (sEl) sEl.textContent = seconds < 10 ? '0' + seconds : seconds;
    }
    setInterval(updateCountdown, 1000);
    updateCountdown();

    // === INTERSECCIÓN DE PARÁMETROS URL Y RENDERIZADO DEL BOLETO VIP ===
    const txtNombre = document.getElementById('nombre');
    const displayPases = document.getElementById('pases-display');
    const inputPases = document.getElementById('pases-input');
    const rsvpInstruction = document.getElementById('rsvp-instruction');
    const rsvpForm = document.getElementById('rsvpForm');
    const statusMessage = document.getElementById('confirmacion');
    const confirmadoCard = document.getElementById('pase-confirmado-card');

    const urlParams = new URLSearchParams(window.location.search);
    const invitadoParam = urlParams.get('invitado');
    const pasesParam = urlParams.get('pases');

    // Crear un ID limpio para Firebase y localStorage
    const nombreLimpio = invitadoParam ? invitadoParam.replace(/_/g, ' ').trim() : '';
    const invitadoId = nombreLimpio
        ? nombreLimpio.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]/g, '_')
        : null;
    const storageKey = invitadoId ? `xv_confirmado_${invitadoId}` : 'xv_confirmado_general';

    if (nombreLimpio) {
        if (txtNombre) {
            txtNombre.value = nombreLimpio;
            txtNombre.readOnly = true;
            txtNombre.style.background = "rgba(0, 0, 0, 0.04)";
        }
        if (rsvpInstruction) {
            rsvpInstruction.innerHTML = `¡Hola <strong>${nombreLimpio}</strong>! Asegura tus lugares exclusivos respondiendo el formulario.`;
        }
    }

    // Calcular pases desde la URL
    let cantPases = 1;
    if (pasesParam && !isNaN(pasesParam)) {
        cantPases = parseInt(pasesParam);
    }
    if (inputPases) inputPases.value = cantPases;

    if (displayPases) {
        const iconHTML = cantPases === 1
            ? `<i class="fa-solid fa-ticket-simple"></i>`
            : `<i class="fa-solid fa-tickets-airline"></i>`;
        const textHTML = cantPases === 1
            ? `Válido por: <strong>1 PASE EXCLUSIVO</strong>`
            : `Válido por: <strong>${cantPases} PASES EXCLUSIVOS</strong>`;
        displayPases.querySelector('.ticket-icon').innerHTML = iconHTML;
        displayPases.querySelector('.ticket-text-main').innerHTML = textHTML;
    }

    // Función para ocultar el formulario y mostrar solo los datos confirmados
    function mostrarPaseConfirmado(datos) {
        if (rsvpForm) rsvpForm.style.display = 'none';
        if (rsvpInstruction) rsvpInstruction.style.display = 'none';
        if (!confirmadoCard) return;

        document.getElementById('conf-nombre').textContent = datos.nombre;
        document.getElementById('conf-telefono').textContent = datos.telefono;
        document.getElementById('conf-pases').textContent =
            datos.pases === 1 ? '1 PASE EXCLUSIVO' : `${datos.pases} PASES EXCLUSIVOS`;
        document.getElementById('conf-folio').textContent = datos.folio || 'REGISTRADO';
        document.getElementById('conf-mensaje').textContent = datos.mensaje ? `"${datos.mensaje}"` : '';

        confirmadoCard.style.display = 'block';
    }

    // Verificar si ya confirmó (1. localStorage, 2. Firebase)
    async function verificarConfirmacionPrevia() {
        const guardadoLocal = localStorage.getItem(storageKey);
        if (guardadoLocal) {
            try {
                mostrarPaseConfirmado(JSON.parse(guardadoLocal));
                return;
            } catch (e) {}
        }

        if (invitadoId && window.db && window.doc && window.getDoc) {
            try {
                const ref = window.doc(window.db, "asistencias", invitadoId);
                const snap = await window.getDoc(ref);
                if (snap.exists()) {
                    const datos = snap.data();
                    localStorage.setItem(storageKey, JSON.stringify(datos));
                    mostrarPaseConfirmado(datos);
                }
            } catch (err) {
                console.error("Error verificando confirmación:", err);
            }
        }
    }

    // Esperar un instante para asegurar que firebase-config.js (module) ya cargó
    setTimeout(verificarConfirmacionPrevia, 300);

    // === ENVÍO DEL FORMULARIO RSVP ===
    if (rsvpForm) {
        rsvpForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            if (bgAudio && bgAudio.paused) playAudio();

            const nombre = document.getElementById('nombre').value.trim();
            const telefono = document.getElementById('telefono').value.trim();
            const mensaje = document.getElementById('mensaje').value.trim();
            const pasesFinales = parseInt(document.getElementById('pases-input')?.value || "1");

            if (!nombre || !telefono) {
                if (statusMessage) {
                    statusMessage.style.color = '#ff6b6b';
                    statusMessage.textContent = '❌ Por favor llena los campos requeridos.';
                }
                return;
            }

            const folio = 'XV-' + Math.random().toString(36).substring(2, 7).toUpperCase();
            const registro = {
                nombre,
                telefono,
                pases: pasesFinales,
                mensaje: mensaje || "¡Ahí nos vemos!",
                folio,
                fecha: new Date().toISOString()
            };

            const textoWhatsApp =
                `🤠 *CONFIRMACIÓN ASISTENCIA - XV JESÚS TADEO* 🤠%0A%0A` +
                `🔖 *Folio oficial:* ${folio}%0A` +
                `👤 *Nombre:* ${encodeURIComponent(nombre)}%0A` +
                `📱 *Teléfono:* ${encodeURIComponent(telefono)}%0A` +
                `🎫 *Lugares asignados:* ${pasesFinales} pases%0A` +
                `📝 *Mensaje:* ${encodeURIComponent(registro.mensaje)}`;

            const urlWhatsApp = `https://wa.me/528711092087?text=${textoWhatsApp}`;

            try {
                if (statusMessage) {
                    statusMessage.style.color = '#8b5a2b';
                    statusMessage.textContent = '⏳ Registrando pase VIP...';
                }

                if (window.db) {
                    if (invitadoId && window.doc && window.setDoc) {
                        await window.setDoc(window.doc(window.db, "asistencias", invitadoId), registro);
                    } else if (window.collection && window.addDoc) {
                        await window.addDoc(window.collection(window.db, "asistencias"), registro);
                    }
                }

                // Guardar localmente para que al regresar no salga el formulario
                localStorage.setItem(storageKey, JSON.stringify(registro));

                // Cambiar de inmediato a la vista de Pase Confirmado
                mostrarPaseConfirmado(registro);

                setTimeout(() => {
                    window.location.href = urlWhatsApp;
                }, 800);

            } catch (error) {
                console.error("Error Firebase:", error);
                localStorage.setItem(storageKey, JSON.stringify(registro));
                mostrarPaseConfirmado(registro);
                setTimeout(() => {
                    window.location.href = urlWhatsApp;
                }, 600);
            }
        });
    }
});
