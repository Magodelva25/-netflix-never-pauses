(function() {
  'use strict';

  // Verificar si está habilitado para esta pestaña
  const isEnabled = () => {
    return new Promise((resolve) => {
      chrome.storage.local.get(['enabled'], (result) => {
        resolve(result.enabled !== false); // Por defecto habilitado
      });
    });
  };

  // Lista completa de eventos a bloquear
  const BLOCKED_EVENTS = [
    // Visibility
    'visibilitychange',
    'webkitvisibilitychange',
    // Focus
    'blur',
    'focus',
    'focusin',
    'focusout',
    // Page lifecycle
    'pagehide',
    'pageshow',
    'unload',
    'beforeunload',
    // Mouse (para detectar salida)
    'mouseleave',
    'mouseout'
  ];

  // Sobrescribir addEventListener para interceptar registro de listeners
  const originalAddEventListener = EventTarget.prototype.addEventListener;
  EventTarget.prototype.addEventListener = function(type, listener, options) {
    if (BLOCKED_EVENTS.includes(type)) {
      // No registrar el listener - Netflix nunca sabrá del evento
      return;
    }
    return originalAddEventListener.call(this, type, listener, options);
  };

  // Sobrescribir propiedades de visibilidad
  const overrideProperty = (obj, prop, value) => {
    Object.defineProperty(obj, prop, {
      get: () => value,
      configurable: true
    });
  };

  overrideProperty(Document.prototype, 'visibilityState', 'visible');
  overrideProperty(Document.prototype, 'hidden', false);

  // Sobrescribir hasFocus
  Document.prototype.hasFocus = function() {
    return true;
  };

  // Sobrescribir removeEventListener también por consistencia
  const originalRemoveEventListener = EventTarget.prototype.removeEventListener;
  EventTarget.prototype.removeEventListener = function(type, listener, options) {
    if (BLOCKED_EVENTS.includes(type)) {
      return;
    }
    return originalRemoveEventListener.call(this, type, listener, options);
  };

  // Bloquear handlers inline
  const blockInlineHandlers = () => {
    const handlers = [
      'onvisibilitychange',
      'onblur',
      'onfocus',
      'onfocusin',
      'onfocusout',
      'onpagehide',
      'onpageshow',
      'onunload',
      'onbeforeunload',
      'onmouseleave',
      'onmouseout'
    ];

    handlers.forEach(handler => {
      Object.defineProperty(window, handler, {
        get: () => null,
        set: () => {},
        configurable: true
      });
      Object.defineProperty(document, handler, {
        get: () => null,
        set: () => {},
        configurable: true
      });
    });
  };

  blockInlineHandlers();

  console.log('[AlwaysActive] Protección activa - Netflix no detectará cambios de pestaña');

})();
