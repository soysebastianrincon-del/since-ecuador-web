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
    this.tooltip = null;
  }

  /*
   * Medir el clic, componer el mensaje real de la pagina y abrir WhatsApp lo
   * hace js/canales.js 3.1 (enganchado por destino del enlace, no por esta
   * clase — ver el comentario en _layouts/default.html). Antes este modulo
   * tambien fijaba el href de los [data-whatsapp-link] con un mensaje
   * generico propio y abria WhatsApp por su cuenta al hacer clic (su propio
   * event listener con preventDefault + window.open). Eso pisaba en silencio
   * el mensaje real de la pagina: canales.js prioriza el ?text= que ya
   * trae el href sobre el mensaje del <body>, asi que el texto generico de
   * este modulo ganaba siempre sobre el mensaje real que compone el layout
   * (ver _wa_asunto en default.html). Se quito esa parte, junto con el modal
   * de exit-intent/recuperacion por visibilidad que nunca llegaba a
   * dispararse (sus dos unicas llamadas ya estaban comentadas): este modulo
   * ahora solo monta el tooltip del boton flotante, que no compite con nada
   * de canales.js.
   */
  async init() {
    this.setupFloatingButton();
    this.hideWhileHero();

    const links = document.querySelectorAll("[data-whatsapp-link]");
    links.forEach((link) => {
      link.addEventListener("click", () => this.hideTooltip());
    });
  }

  setupFloatingButton() {
    // Buscar botón flotante de WhatsApp
    const floatingButton = document.querySelector(
      '.whatsapp-float, .whatsapp-floating, .floating-whatsapp, [class*="whatsapp"][class*="float"]',
    );

    // En celular el globo tapaba textos y botones: allí queda solo el botón verde.
    const esAngosta = window.matchMedia("(max-width: 900px)").matches;
    if (floatingButton && !esAngosta) {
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

  /*
   * El boton flotante y su globo no se muestran mientras el hero esta en
   * pantalla: alli ya esta el CTA principal y en movil el globo tapaba el
   * texto del hero (2026-10-08). Aparecen al salir del hero. Si el JS no
   * corre, el boton queda visible como antes.
   */
  hideWhileHero() {
    const hero = document.querySelector("header.hero, header.hero-services, section.hero, section.portada, .v2-hero");
    if (!hero || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(([entry]) => {
      document.body.classList.toggle("hero-visible", entry.isIntersecting);
    });
    observer.observe(hero);
  }

  hideTooltip() {
    if (this.tooltip && this.tooltip.parentNode) {
      this.tooltip.style.animation = "tooltipSlideIn 0.3s ease-out reverse";
      this.app.addTimer(() => this.tooltip.remove(), 300);
    }
  }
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

    // prefers-reduced-motion: los elementos quedan visibles sin animar (el
    // CSS de universal.css ya los fuerza a opacity:1/transform:none), asi que
    // ni siquiera hace falta montar el observer.
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersReducedMotion) return;

    const observer = new IntersectionObserver(
      (entries) => this.handleIntersection(entries, observer),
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

  handleIntersection(entries, observer) {
    entries.forEach((entry) => {
      const element = entry.target;
      if (entry.isIntersecting) {
        element.classList.remove("is-hidden");
        requestAnimationFrame(() => {
          element.classList.add("is-visible");
        });
        // Se revela una sola vez: no hace falta seguir observando ni volver a
        // ocultarlo si el usuario sube y baja la pagina.
        observer.unobserve(element);
      }
    });
  }
}

class BlogSliderModule {
  constructor(app) {
    this.app = app;
    this.sliders = [];
    this.animationIds = new Map();
    this.prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
  }

  async init() {
    this.sliders = document.querySelectorAll(".tarjeta-blog");
    if (this.sliders.length === 0) return;

    this.sliders.forEach((slider) => this.setupSlider(slider));
  }

  setupSlider(slider) {
    const items = slider.querySelectorAll(".digital-item");
    if (items.length <= 1) return;

    let scrollAmount = slider.scrollLeft;
    const scrollSpeed = 1.5;
    let isScrolling = true;
    // El slider tambien se pausa fuera de pantalla (ver IntersectionObserver
    // mas abajo): antes seguia corriendo requestAnimationFrame indefinidamente
    // aunque no fuera visible.
    let isVisible = true;

    const animateScroll = () => {
      if (!isScrolling || !isVisible) return;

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
      if (this.prefersReducedMotion) return;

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

    if (!this.prefersReducedMotion) {
      const visibilityObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            isVisible = entry.isIntersecting;
            if (isVisible) {
              startAnimation();
            } else {
              stopAnimation();
              isScrolling = true; // listo para retomar cuando vuelva a entrar
            }
          });
        },
        { threshold: 0 },
      );
      this.app.addObserver(visibilityObserver);
      visibilityObserver.observe(slider);
    }

    this.setupDragFunctionality(slider, stopAnimation, resumeAnimation);

    this.app.addEventListeners(slider, {
      mouseenter: stopAnimation,
      mouseleave: resumeAnimation,
      touchstart: stopAnimation,
      touchend: resumeAnimation,
    });

    // Con reduced motion no arranca el auto-scroll, pero el slider se sigue
    // pudiendo recorrer a mano (drag, scroll nativo con teclado/trackpad).
    if (!this.prefersReducedMotion) {
      startAnimation();
    }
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
