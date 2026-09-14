/**
 * SINCE MARKETING - Sistema JavaScript Principal
 * Funcionalidades core sin astronautas
 */

class SinceApp {
  constructor() {
    this.modules = new Map();
    this.observers = new Set();
    this.timers = new Set();
    this.eventListeners = new Map();
    this.isInitialized = false;
  }

  registerModule(name, moduleClass, dependencies = []) {
    this.modules.set(name, {
      class: moduleClass,
      dependencies,
      instance: null,
      loaded: false,
    });
  }

  async initModule(name) {
    const module = this.modules.get(name);
    if (!module || module.loaded) return module?.instance;

    for (const dep of module.dependencies) {
      await this.initModule(dep);
    }

    try {
      module.instance = new module.class(this);
      await module.instance.init?.();
      module.loaded = true;
      return module.instance;
    } catch (error) {
      console.error(`Error inicializando módulo ${name}:`, error);
      return null;
    }
  }

  addEventListeners(element, events) {
    if (!this.eventListeners.has(element)) {
      this.eventListeners.set(element, new Map());
    }

    const elementListeners = this.eventListeners.get(element);

    for (const [event, handler] of Object.entries(events)) {
      element.addEventListener(event, handler, { passive: true });
      elementListeners.set(event, handler);
    }
  }

  addTimer(timerFn, delay = 0) {
    const timer = setTimeout(timerFn, delay);
    this.timers.add(timer);
    return timer;
  }

  addInterval(intervalFn, delay) {
    const interval = setInterval(intervalFn, delay);
    this.timers.add(interval);
    return interval;
  }

  addObserver(observer) {
    this.observers.add(observer);
    return observer;
  }

  cleanup() {
    this.observers.forEach((observer) => observer.disconnect?.());
    this.observers.clear();

    this.timers.forEach((timer) => clearTimeout(timer));
    this.timers.clear();

    this.eventListeners.forEach((events, element) => {
      events.forEach((handler, event) => {
        element.removeEventListener(event, handler);
      });
    });
    this.eventListeners.clear();

    this.modules.forEach((module) => {
      if (module.instance?.cleanup) {
        module.instance.cleanup();
      }
    });
  }

  async init() {
    if (this.isInitialized) return;

    const modulesToLoad = this.determineModulesToLoad();
    const loadPromises = modulesToLoad.map((name) => this.initModule(name));
    await Promise.allSettled(loadPromises);

    window.addEventListener("beforeunload", () => this.cleanup());
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) {
        this.pauseModules();
      } else {
        this.resumeModules();
      }
    });

    this.isInitialized = true;
  }

  determineModulesToLoad() {
    const modules = ["whatsapp", "scrollToTop", "animations"];

    if (document.querySelector(".tarjeta-blog")) {
      modules.push("blogSlider");
    }

    if (document.querySelector(".floating-message")) {
      modules.push("floatingMessage");
    }

    return modules;
  }

  pauseModules() {
    this.modules.forEach((module) => {
      if (module.instance?.pause) {
        module.instance.pause();
      }
    });
  }

  resumeModules() {
    this.modules.forEach((module) => {
      if (module.instance?.resume) {
        module.instance.resume();
      }
    });
  }
}

// ================================
// MÓDULO WHATSAPP CON RECUPERACIÓN
// ================================

class WhatsAppModule {
  constructor(app) {
    this.app = app;
    this.isMobile =
      /iPhone|Android|iPad|iPod|Windows Phone|webOS|BlackBerry|Opera Mini|IEMobile|Mobile/i.test(
        navigator.userAgent,
      );
    // El numero sale del <body data-wa-phone>, que el layout rellena desde
    // _config.yml. Antes estaba escrito aqui y cambiarlo en el config no
    // cambiaba los enlaces que monta este modulo.
    this.phone = (document.body.dataset.waPhone || "593995171362").replace(/[^0-9]/g, "");
    this.hasClickedWhatsApp = false;
    this.exitIntentShown = false;
    this.whatsappClickTime = null;
  }

  async init() {
    const links = document.querySelectorAll("[data-whatsapp-link]");
    if (links.length === 0) return;

    this.setupWhatsAppLinks(links);
    this.setupFloatingButton();
    // setupExitIntent() y setupVisibilityTracking() desactivados: su cuadro
    // competia con el de lead-whatsapp.js. Ver la nota de trackWhatsAppClick.
  }

  setupWhatsAppLinks(links) {
    const currentUrl = window.location.href;
    const message =
      "¡Hola! Necesito más información sobre los servicios que vi en tu página web 🌐";

    // Generar URL directa según el dispositivo - sin modal inmediato
    const url = this.generateWhatsAppUrl(message);

    links.forEach((link) => {
      link.setAttribute("href", url);
      link.setAttribute("target", "_blank");
      link.setAttribute("rel", "noopener");

      link.addEventListener("click", (e) => {
        this.hasClickedWhatsApp = true;
        this.trackWhatsAppClick();

        // Ocultar tooltip si existe
        this.hideTooltip();

        // Para desktop, intentar detectar preferencia del usuario antes de abrir
        if (!this.isMobile) {
          e.preventDefault();
          this.openWhatsAppWithFallback(message);
        }
      });
    });
  }

  generateWhatsAppUrl(message) {
    // Móvil: siempre usa wa.me que abre la app si está instalada
    if (this.isMobile) {
      return `https://wa.me/${this.phone}?text=${message}`;
    }

    // Desktop: usar enfoque inteligente que deja al usuario elegir
    return `https://wa.me/${this.phone}?text=${message}`;
  }

  openWhatsAppWithFallback(message) {
    // Enfoque: abrir directamente wa.me (funciona para desktop también)
    // wa.me detectará automáticamente si el usuario quiere WhatsApp Web o la app
    const waMeUrl = `https://wa.me/${this.phone}?text=${encodeURIComponent(message)}`;
    window.open(waMeUrl, "_blank");

    // Marcar tiempo para posible recuperación de lead
    this.whatsappClickTime = Date.now();

    // NO abrir modal automáticamente - solo si el usuario regresa
    // La lógica de recuperación está en setupExitIntent y setupVisibilityTracking
  }

  setupFloatingButton() {
    // Buscar botón flotante de WhatsApp
    const floatingButton = document.querySelector(
      '.whatsapp-float, .whatsapp-floating, .floating-whatsapp, [class*="whatsapp"][class*="float"]',
    );

    if (floatingButton) {
      this.createFloatingTooltip(floatingButton);
    }
  }

  createFloatingTooltip(button) {
    // Crear tooltip
    const tooltip = document.createElement("div");
    tooltip.className = "whatsapp-tooltip";
    tooltip.innerHTML = `
      <div class="whatsapp-tooltip-content">
        <div class="whatsapp-tooltip-text">
          <strong>¿Tienes preguntas?</strong><br>
          <span>Escríbenos por WhatsApp</span>
        </div>
        <button class="whatsapp-tooltip-close" onclick="this.closest('.whatsapp-tooltip').remove()">×</button>
      </div>
      <div class="whatsapp-tooltip-arrow"></div>
    `;

    // Agregar al DOM
    document.body.appendChild(tooltip);

    // Guardar referencia
    this.tooltip = tooltip;

    // Agregar pulso después de 3 segundos
    this.app.addTimer(() => {
      if (tooltip.parentNode) {
        tooltip.classList.add("pulse");
      }
    }, 3000);

    // Auto-hide después de 12 segundos
    this.app.addTimer(() => {
      if (tooltip.parentNode) {
        tooltip.style.animation = "tooltipSlideIn 0.3s ease-out reverse";
        this.app.addTimer(() => tooltip.remove(), 300);
      }
    }, 12000);

    // Mostrar tooltip cuando el usuario haga scroll
    this.setupTooltipTriggers();
  }

  setupTooltipTriggers() {
    let hasScrolled = false;

    const showTooltipOnScroll = () => {
      if (!hasScrolled && window.scrollY > 300) {
        hasScrolled = true;

        // Si el tooltip ya fue removido, no hacer nada
        if (this.tooltip && this.tooltip.parentNode) {
          this.tooltip.style.animation = "tooltipSlideIn 0.4s ease-out";
          this.tooltip.classList.add("pulse");
        }
      }
    };

    this.app.addEventListeners(window, {
      scroll: showTooltipOnScroll,
    });
  }

  hideTooltip() {
    if (this.tooltip && this.tooltip.parentNode) {
      this.tooltip.style.animation = "tooltipSlideIn 0.3s ease-out reverse";
      this.app.addTimer(() => this.tooltip.remove(), 300);
    }
  }

  setupExitIntent() {
    let exitIntentTimer = null;

    document.addEventListener("mouseleave", (e) => {
      // Solo mostrar si YA hizo clic en WhatsApp y está intentando abandonar sin completar
      if (e.clientY <= 0 && this.hasClickedWhatsApp && !this.exitIntentShown) {
        // Verificar si pasó tiempo suficiente desde el clic en WhatsApp (mínimo 5 segundos)
        const timeSinceClick = this.whatsappClickTime ? Date.now() - this.whatsappClickTime : Infinity;

        if (timeSinceClick > 5000) {
          if (exitIntentTimer) {
            clearTimeout(exitIntentTimer);
          }

          exitIntentTimer = this.app.addTimer(() => {
            this.showExitIntentPopup();
          }, 500);
        }
      }
    });

    document.addEventListener("mouseenter", () => {
      if (exitIntentTimer) {
        clearTimeout(exitIntentTimer);
        exitIntentTimer = null;
      }
    });
  }

  setupVisibilityTracking() {
    let pageStartTime = Date.now();
    let wasHidden = false;

    document.addEventListener("visibilitychange", () => {
      if (document.hidden) {
        wasHidden = true;
      } else if (wasHidden) {
        // El usuario regresa a la página después de estar en otra pestaña

        // Solo mostrar si YA hizo clic en WhatsApp, estuvo fuera suficiente tiempo,
        // y vuelve a la pestaña
        const timeSinceClick = this.whatsappClickTime ? Date.now() - this.whatsappClickTime : 0;

        if (
          timeSinceClick > 10000 && // Mínimo 10 segundos desde el clic
          this.hasClickedWhatsApp &&
          !this.exitIntentShown
        ) {
          this.app.addTimer(() => {
            if (!document.hidden) {
              this.showRecoveryPopup();
            }
          }, 2000);
        }

        wasHidden = false;
      }
    });
  }

  showExitIntentPopup() {
    if (this.exitIntentShown) return;

    this.exitIntentShown = true;

    const modal = this.createWhatsAppModal({
      title: "¿Se te complicó abrir WhatsApp? 🤔",
      subtitle: "Parece que tuviste problemas para contactarnos",
      message: "Intentémoslo de nuevo o copia nuestro número",
      buttonText: "Intentar de nuevo",
      type: "exit-intent",
      showCopyOption: true,
    });

    document.body.appendChild(modal);

    // Auto-close después de 15 segundos
    this.app.addTimer(() => {
      if (modal.parentNode) {
        modal.remove();
      }
    }, 15000);
  }

  showRecoveryPopup() {
    if (this.exitIntentShown) return;

    this.exitIntentShown = true;

    const modal = this.createWhatsAppModal({
      title: "¿Te funcionó el enlace de WhatsApp? 📱",
      subtitle: "Vemos que intentaste contactarnos hace un momento",
      message: "Si no se abrió WhatsApp, aquí tienes otras opciones",
      buttonText: "Abrir WhatsApp",
      type: "recovery",
      showCopyOption: true,
    });

    document.body.appendChild(modal);

    // Auto-close después de 20 segundos
    this.app.addTimer(() => {
      if (modal.parentNode) {
        modal.remove();
      }
    }, 20000);
  }

  createWhatsAppModal({
    title,
    subtitle,
    message,
    buttonText,
    type,
    showCopyOption = false,
  }) {
    const currentUrl = window.location.href;
    const whatsappMessage = `¡Hola! ${subtitle} Necesito más información sobre los servicios que vi en: ${currentUrl}`;

    const url = this.isMobile
      ? `https://wa.me/${this.phone}?text=${encodeURIComponent(whatsappMessage)}`
      : `https://web.whatsapp.com/send?phone=${this.phone}&text=${encodeURIComponent(whatsappMessage)}`;

    const copyButtonHtml = showCopyOption
      ? `
      <button onclick="navigator.clipboard.writeText('${this.phone}'); this.textContent='¡Copiado!'; setTimeout(() => this.textContent='Copiar número', 2000)" 
              class="whatsapp-copy-button">
        Copiar número: ${this.phone}
      </button>
    `
      : "";

    const modal = document.createElement("div");
    modal.className = "whatsapp-modal";
    modal.innerHTML = `
      <div class="whatsapp-modal-content">
        <button class="whatsapp-modal-close" onclick="this.closest('.whatsapp-modal').remove()">×</button>
        
        <div class="whatsapp-modal-header">
          <h3>${title}</h3>
          <p>${subtitle}</p>
        </div>
        
        <div class="whatsapp-modal-body">
          <p>${message}</p>
          
          <a href="${url}" 
             target="_blank" 
             rel="noopener"
             class="whatsapp-modal-button"
             onclick="this.closest('.whatsapp-modal').remove()">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.482"/>
            </svg>
            ${buttonText}
          </a>
          
          ${copyButtonHtml}
        </div>
        
        <div class="whatsapp-modal-footer">
          <small>Te respondemos en minutos</small>
        </div>
      </div>
      
      <style>
        .whatsapp-modal {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0.6);
          z-index: 10000;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
          animation: fadeIn 0.3s ease-out;
        }
        
        .whatsapp-modal-content {
          background: white;
          border-radius: 16px;
          padding: 24px;
          max-width: 400px;
          width: 100%;
          position: relative;
          text-align: center;
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
          animation: slideUp 0.3s ease-out;
        }
        
        .whatsapp-modal-close {
          position: absolute;
          top: 12px;
          right: 16px;
          background: none;
          border: none;
          font-size: 24px;
          cursor: pointer;
          color: #666;
          line-height: 1;
          padding: 4px;
          border-radius: 50%;
          width: 32px;
          height: 32px;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        
        .whatsapp-modal-close:hover {
          background: #f5f5f5;
        }
        
        .whatsapp-modal-header h3 {
          margin: 0 0 8px;
          color: #333;
          font-size: 22px;
        }
        
        .whatsapp-modal-header p {
          margin: 0 0 16px;
          color: #666;
          font-size: 15px;
        }
        
        .whatsapp-modal-body p {
          margin: 0 0 20px;
          color: #555;
          line-height: 1.4;
        }
        
        .whatsapp-modal-button {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: #25D366;
          color: white;
          padding: 14px 24px;
          border-radius: 12px;
          text-decoration: none;
          font-weight: 600;
          font-size: 16px;
          transition: all 0.3s ease;
          border: 2px solid #25D366;
          min-width: 200px;
          justify-content: center;
          margin-bottom: 12px;
        }
        
        .whatsapp-modal-button:hover {
          background: #128C7E;
          border-color: #128C7E;
          transform: translateY(-2px);
        }
        
        .whatsapp-copy-button {
          display: block;
          background: #f5f5f5;
          color: #333;
          padding: 10px 20px;
          border-radius: 8px;
          border: none;
          cursor: pointer;
          font-size: 14px;
          transition: all 0.3s ease;
          width: 100%;
          margin-top: 8px;
        }
        
        .whatsapp-copy-button:hover {
          background: #e0e0e0;
        }
        
        .whatsapp-modal-footer {
          margin-top: 16px;
          color: #888;
          font-size: 14px;
        }
        
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        
        @keyframes slideUp {
          from { transform: translateY(20px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
        
        @media (max-width: 480px) {
          .whatsapp-modal {
            padding: 16px;
          }
          
          .whatsapp-modal-content {
            padding: 20px;
          }
        }
      </style>
    `;

    // Cerrar al hacer clic fuera
    modal.addEventListener("click", (e) => {
      if (e.target === modal) {
        modal.remove();
      }
    });

    return modal;
  }

  /*
   * Medicion y recuperacion: las hace js/lead-whatsapp.js.
   *
   * Este modulo solo conserva lo que no duplica: fijar el href de los
   * [data-whatsapp-link] y el globo del boton flotante. Antes empujaba su
   * propio evento 'whatsapp_contact' (que habria contado doble) y montaba dos
   * cuadros mas —exit intent y recuperacion por visibilidad— que competian
   * con el de lead-whatsapp.js. Y solo cubria los [data-whatsapp-link]: los
   * demas enlaces a WhatsApp del sitio no se median.
   */
  trackWhatsAppClick() { /* lo hace lead-whatsapp.js */ }
}

// ================================
// OTROS MÓDULOS (sin cambios)
// ================================

class ScrollToTopModule {
  constructor(app) {
    this.app = app;
    this.button = document.getElementById("scroll-to-top");
    this.isVisible = false;
    this.scrollTimer = null;
  }

  async init() {
    if (!this.button) return;

    this.app.addEventListeners(window, {
      scroll: () => this.handleScroll(),
    });

    this.app.addEventListeners(this.button, {
      click: () => this.scrollToTop(),
    });
  }

  handleScroll() {
    if (this.scrollTimer) return;

    this.scrollTimer = requestAnimationFrame(() => {
      this.toggleVisibility();
      this.scrollTimer = null;
    });
  }

  toggleVisibility() {
    const shouldShow = window.pageYOffset > 300;
    if (shouldShow !== this.isVisible) {
      this.isVisible = shouldShow;
      this.button.classList.toggle("visible", shouldShow);
    }
  }

  scrollToTop() {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  pause() {
    if (this.scrollTimer) {
      cancelAnimationFrame(this.scrollTimer);
      this.scrollTimer = null;
    }
  }
}

class AnimationsModule {
  constructor(app) {
    this.app = app;
    this.elements = [];
  }

  async init() {
    this.elements = document.querySelectorAll(".animate-element");
    if (this.elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => this.handleIntersection(entries),
      {
        threshold: 0.2,
        rootMargin: "50px",
      },
    );

    this.app.addObserver(observer);

    this.elements.forEach((element) => {
      element.classList.add("is-hidden");
      observer.observe(element);
    });
  }

  handleIntersection(entries) {
    entries.forEach((entry) => {
      const element = entry.target;
      if (entry.isIntersecting) {
        element.classList.remove("is-hidden");
        requestAnimationFrame(() => {
          element.classList.add("is-visible");
        });
      } else {
        element.classList.remove("is-visible");
        element.classList.add("is-hidden");
      }
    });
  }
}

class BlogSliderModule {
  constructor(app) {
    this.app = app;
    this.sliders = [];
    this.animationIds = new Map();
  }

  async init() {
    this.sliders = document.querySelectorAll(".tarjeta-blog");
    if (this.sliders.length === 0) return;

    this.sliders.forEach((slider) => this.setupSlider(slider));
  }

  setupSlider(slider) {
    const items = slider.querySelectorAll(".digital-item");
    if (items.length <= 1) return;

    let scrollAmount = 0;
    const scrollSpeed = 1.5;
    let isScrolling = true;

    const animateScroll = () => {
      if (!isScrolling) return;

      scrollAmount += scrollSpeed;
      slider.scrollLeft = scrollAmount;

      if (scrollAmount >= slider.scrollWidth - slider.offsetWidth) {
        scrollAmount = 0;
        slider.scrollLeft = 0;
      }

      const animationId = requestAnimationFrame(animateScroll);
      this.animationIds.set(slider, animationId);
    };

    const startAnimation = () => {
      const currentId = this.animationIds.get(slider);
      if (currentId) cancelAnimationFrame(currentId);

      const animationId = requestAnimationFrame(animateScroll);
      this.animationIds.set(slider, animationId);
    };

    const stopAnimation = () => {
      const currentId = this.animationIds.get(slider);
      if (currentId) {
        cancelAnimationFrame(currentId);
        this.animationIds.delete(slider);
      }
      isScrolling = false;
    };

    const resumeAnimation = () => {
      isScrolling = true;
      startAnimation();
    };

    this.setupDragFunctionality(slider, stopAnimation, resumeAnimation);

    this.app.addEventListeners(slider, {
      mouseenter: stopAnimation,
      mouseleave: resumeAnimation,
      touchstart: stopAnimation,
      touchend: resumeAnimation,
    });

    startAnimation();
  }

  setupDragFunctionality(slider, stopAnimation, resumeAnimation) {
    let isDragging = false;
    let startPosition = 0;
    let startScrollLeft = 0;

    const startDrag = (e) => {
      isDragging = true;
      slider.style.cursor = "grabbing";
      startPosition = e.pageX - slider.offsetLeft;
      startScrollLeft = slider.scrollLeft;
      stopAnimation();
    };

    const drag = (e) => {
      if (!isDragging) return;
      e.preventDefault();
      const x = e.pageX - slider.offsetLeft;
      const scroll = (x - startPosition) * 2;
      slider.scrollLeft = startScrollLeft - scroll;
    };

    const stopDrag = () => {
      isDragging = false;
      slider.style.cursor = "grab";
      resumeAnimation();
    };

    this.app.addEventListeners(slider, {
      mousedown: startDrag,
      mousemove: drag,
      mouseup: stopDrag,
      mouseleave: stopDrag,
    });
  }

  cleanup() {
    this.animationIds.forEach((id) => cancelAnimationFrame(id));
    this.animationIds.clear();
  }
}

class FloatingMessageModule {
  constructor(app) {
    this.app = app;
    this.message = document.querySelector(".floating-message");
  }

  async init() {
    if (!this.message) return;

    this.app.addTimer(() => {
      this.message.style.transition = "transform 0.5s ease-out";
      this.message.style.transform = "translateX(0)";
    }, 1000);

    window.closeFloatingMessage = () => this.closeMessage();
  }

  closeMessage() {
    if (this.message) {
      this.message.style.transition = "transform 0.5s ease-in-out";
      this.message.style.transform = "translateX(150%)";
      this.app.addTimer(() => this.message.remove(), 500);
    }
  }
}

// ================================
// INICIALIZACIÓN
// ================================

const sinceApp = new SinceApp();

sinceApp.registerModule("whatsapp", WhatsAppModule);
sinceApp.registerModule("scrollToTop", ScrollToTopModule);
sinceApp.registerModule("animations", AnimationsModule);
sinceApp.registerModule("blogSlider", BlogSliderModule);
sinceApp.registerModule("floatingMessage", FloatingMessageModule);

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", () => sinceApp.init());
} else {
  sinceApp.init();
}

window.sinceApp = sinceApp;
