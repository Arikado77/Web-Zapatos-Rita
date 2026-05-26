/**
 * validacion.js
 * Tiendas.com/zapatos-fiesta-baratos
 * Desarrollo Web Profesional — Carlos Eduardo Arikado Márquez
 *
 * Validación FrontEnd (navegador) + simulación de respuesta BackEnd (servidor)
 */

'use strict';

/* ══════════════════════════════════════════════════════════════
   MENÚ RESPONSIVE
══════════════════════════════════════════════════════════════ */
function toggleMenu() {
  const nav = document.querySelector('.main-nav');
  nav.classList.toggle('open');
}

/* ══════════════════════════════════════════════════════════════
   UTILIDADES DE VALIDACIÓN
══════════════════════════════════════════════════════════════ */

/**
 * Muestra un mensaje de error asociado a un campo.
 * @param {HTMLElement} field   - El input/textarea
 * @param {HTMLElement} errSpan - El <span> donde mostrar el error
 * @param {string}      msg     - Mensaje de error
 */
function showError(field, errSpan, msg) {
  field.classList.add('invalid');
  field.classList.remove('valid');
  if (errSpan) errSpan.textContent = msg;
}

/**
 * Marca un campo como válido y limpia el mensaje de error.
 */
function showValid(field, errSpan) {
  field.classList.remove('invalid');
  field.classList.add('valid');
  if (errSpan) errSpan.textContent = '';
}

/**
 * Valida formato de email con regex.
 * @param {string} email
 * @returns {boolean}
 */
function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
}

/**
 * Sanitiza texto: elimina etiquetas HTML y caracteres peligrosos.
 * (Simula lo que haría el BackEnd, pero en el lado cliente como capa extra.)
 * @param {string} str
 * @returns {string}
 */
function sanitize(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

/* ══════════════════════════════════════════════════════════════
   FORMULARIO DE BÚSQUEDA — VALIDACIÓN FRONTEND
══════════════════════════════════════════════════════════════ */
(function initSearchForm() {
  const form    = document.getElementById('form-busqueda');
  if (!form) return;

  const input   = document.getElementById('busqueda-input');
  const errMsg  = document.getElementById('busqueda-error');
  const okMsg   = document.getElementById('busqueda-ok');

  /* Validación en tiempo real (oninput) */
  input.addEventListener('input', function () {
    const val = input.value.trim();

    if (val.length === 0) {
      showError(input, errMsg, '');
      okMsg.textContent = '';
      input.classList.remove('invalid', 'valid');
      return;
    }
    if (val.length < 3) {
      showError(input, errMsg, '⚠ Escribe al menos 3 caracteres.');
      okMsg.textContent = '';
      return;
    }
    if (val.length > 100) {
      showError(input, errMsg, '⚠ Máximo 100 caracteres permitidos.');
      okMsg.textContent = '';
      return;
    }
    /* Validar caracteres permitidos (letras, números, espacios, guiones) */
    const pattern = /^[a-zA-ZáéíóúÁÉÍÓÚñÑüÜ0-9\s\-]+$/u;
    if (!pattern.test(val)) {
      showError(input, errMsg, '⚠ Solo se permiten letras, números, espacios y guiones.');
      okMsg.textContent = '';
      return;
    }

    showValid(input, errMsg);
    okMsg.textContent = '✔ Búsqueda válida.';
  });

  /* Validación al enviar */
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    const val = input.value.trim();

    if (val.length < 3) {
      showError(input, errMsg, '⚠ Escribe al menos 3 caracteres para buscar.');
      input.focus();
      return;
    }

    /* ── Simulación de llamada al BackEnd ─────────────────── */
    const safeQuery = sanitize(val);
    simulateBackendSearch(safeQuery);
  });
})();

/**
 * Simula la validación y respuesta del BackEnd (PHP/Node).
 * En producción esto sería un fetch() a /api/buscar
 */
function simulateBackendSearch(query) {
  const errMsg = document.getElementById('busqueda-error');
  const okMsg  = document.getElementById('busqueda-ok');

  okMsg.textContent = '⏳ Buscando en el servidor...';

  /* Simula latencia de red */
  setTimeout(function () {
    /* ── Validaciones que haría el BackEnd ───────────────── */

    // 1. Longitud (el BackEnd siempre re-valida)
    if (query.length < 3 || query.length > 100) {
      okMsg.textContent = '';
      errMsg.textContent = '⚠ [BackEnd] Búsqueda inválida: entre 3 y 100 caracteres.';
      return;
    }

    // 2. Caracteres permitidos (re-validación en servidor)
    const backendPattern = /^[a-zA-ZáéíóúÁÉÍÓÚñÑüÜ0-9\s\-]+$/u;
    if (!backendPattern.test(query)) {
      okMsg.textContent = '';
      errMsg.textContent = '⚠ [BackEnd] Caracteres no permitidos detectados.';
      return;
    }

    // 3. Respuesta exitosa del servidor
    errMsg.textContent = '';
    okMsg.textContent  = `✅ [Servidor] Búsqueda procesada: "${query}" — Se encontraron 42 resultados de zapatos de fiesta baratos.`;
  }, 800);
}

/* ══════════════════════════════════════════════════════════════
   FORMULARIO DE CONTACTO — VALIDACIÓN FRONTEND + BACKEND
══════════════════════════════════════════════════════════════ */
(function initContactForm() {
  const form    = document.getElementById('form-contacto');
  if (!form) return;

  const nombre  = document.getElementById('nombre');
  const email   = document.getElementById('email');
  const mensaje = document.getElementById('mensaje');
  const charCnt = document.getElementById('char-count');
  const success = document.getElementById('form-success');

  const errNombre  = document.getElementById('nombre-error');
  const errEmail   = document.getElementById('email-error');
  const errMensaje = document.getElementById('mensaje-error');

  /* Contador de caracteres en textarea */
  mensaje.addEventListener('input', function () {
    const len = mensaje.value.length;
    charCnt.textContent = `${len} / 500 caracteres`;
    charCnt.style.color = len > 450 ? '#c0392b' : '#6b6b6b';
  });

  /* Validación en tiempo real — Nombre */
  nombre.addEventListener('blur', function () {
    validateNombre();
  });

  /* Validación en tiempo real — Email */
  email.addEventListener('blur', function () {
    validateEmail();
  });

  /* Validación en tiempo real — Mensaje */
  mensaje.addEventListener('blur', function () {
    validateMensaje();
  });

  /* ── Funciones de validación individuales ─────────────── */
  function validateNombre() {
    const val = nombre.value.trim();
    if (val.length === 0) {
      showError(nombre, errNombre, '⚠ El nombre es obligatorio.');
      return false;
    }
    if (val.length < 2) {
      showError(nombre, errNombre, '⚠ Mínimo 2 caracteres.');
      return false;
    }
    if (val.length > 80) {
      showError(nombre, errNombre, '⚠ Máximo 80 caracteres.');
      return false;
    }
    showValid(nombre, errNombre);
    return true;
  }

  function validateEmail() {
    const val = email.value.trim();
    if (val.length === 0) {
      showError(email, errEmail, '⚠ El correo electrónico es obligatorio.');
      return false;
    }
    if (!isValidEmail(val)) {
      showError(email, errEmail, '⚠ Formato de correo inválido. Ej: correo@dominio.com');
      return false;
    }
    showValid(email, errEmail);
    return true;
  }

  function validateMensaje() {
    const val = mensaje.value.trim();
    if (val.length === 0) {
      showError(mensaje, errMensaje, '⚠ El mensaje es obligatorio.');
      return false;
    }
    if (val.length < 10) {
      showError(mensaje, errMensaje, '⚠ El mensaje debe tener al menos 10 caracteres.');
      return false;
    }
    if (val.length > 500) {
      showError(mensaje, errMensaje, '⚠ El mensaje no puede superar los 500 caracteres.');
      return false;
    }
    showValid(mensaje, errMensaje);
    return true;
  }

  /* ── Envío del formulario ─────────────────────────────── */
  form.addEventListener('submit', function (e) {
    e.preventDefault();

    /* 1. Validar todos los campos en FrontEnd */
    const n = validateNombre();
    const m = validateEmail();
    const j = validateMensaje();

    if (!n || !m || !j) {
      /* Enfocar el primer campo inválido */
      if (!n) nombre.focus();
      else if (!m) email.focus();
      else mensaje.focus();
      return;
    }

    /* 2. Preparar datos sanitizados */
    const datos = {
      nombre:  sanitize(nombre.value.trim()),
      email:   sanitize(email.value.trim()),
      mensaje: sanitize(mensaje.value.trim()),
    };

    /* 3. Simular envío al BackEnd */
    simulateBackendContact(datos);
  });

  /**
   * Simula la validación y almacenamiento en el BackEnd.
   * En producción: fetch('/api/contacto', { method: 'POST', body: JSON.stringify(datos) })
   */
  function simulateBackendContact(datos) {
    const submitBtn = form.querySelector('button[type="submit"]');
    submitBtn.textContent = 'Enviando...';
    submitBtn.disabled = true;

    setTimeout(function () {
      /* ── Validaciones BackEnd ────────────────────────── */

      // Re-validar email en servidor
      if (!isValidEmail(datos.email)) {
        errEmail.textContent = '⚠ [Servidor] Correo inválido.';
        submitBtn.textContent = 'Enviar mensaje ✉';
        submitBtn.disabled = false;
        return;
      }

      // Re-validar longitudes
      if (datos.nombre.length < 2 || datos.mensaje.length < 10) {
        submitBtn.textContent = 'Enviar mensaje ✉';
        submitBtn.disabled = false;
        return;
      }

      /* ── Éxito: simular respuesta HTTP 200 del servidor ── */
      console.log('[BackEnd] Datos recibidos y validados:', datos);

      form.reset();
      charCnt.textContent = '0 / 500 caracteres';
      [nombre, email, mensaje].forEach(f => f.classList.remove('valid', 'invalid'));

      success.hidden = false;
      success.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

      submitBtn.textContent = 'Enviar mensaje ✉';
      submitBtn.disabled = false;
    }, 1000);
  }
})();

/* ══════════════════════════════════════════════════════════════
   SMOOTH SCROLL para navegación
══════════════════════════════════════════════════════════════ */
document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      /* Cerrar menú móvil si está abierto */
      document.querySelector('.main-nav').classList.remove('open');
    }
  });
});
