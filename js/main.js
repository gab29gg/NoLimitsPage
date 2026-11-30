/**
 * NO LIMITS — Main JavaScript
 * Interacciones, navegación responsive y feedback de contacto
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Elementos del DOM
  const siteHeader = document.getElementById('siteHeader');
  const mobileToggle = document.getElementById('mobileToggle');
  const navLinks = document.getElementById('navLinks');
  const navLinkItems = document.querySelectorAll('.nav-link, .nav-links a');
  const contactForm = document.getElementById('contactForm');
  const formFeedback = document.getElementById('formFeedback');
  const currentYearSpan = document.getElementById('currentYear');

  // Actualizar año dinámico
  if (currentYearSpan) {
    currentYearSpan.textContent = new Date().getFullYear();
  }

  // 2. Efecto de cabecera al hacer scroll
  const handleScroll = () => {
    if (window.scrollY > 30) {
      siteHeader.classList.add('scrolled');
    } else {
      siteHeader.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll(); // Chequeo inicial

  // 3. Menú móvil (Hamburguesa con Backdrop & Cierre Táctil)
  const navBackdrop = document.getElementById('navBackdrop');

  const closeMobileMenu = () => {
    if (!mobileToggle || !navLinks) return;
    mobileToggle.setAttribute('aria-expanded', 'false');
    mobileToggle.classList.remove('active');
    navLinks.classList.remove('active');
    if (navBackdrop) navBackdrop.classList.remove('active');
    document.body.classList.remove('menu-open');
  };

  const openMobileMenu = () => {
    if (!mobileToggle || !navLinks) return;
    mobileToggle.setAttribute('aria-expanded', 'true');
    mobileToggle.classList.add('active');
    navLinks.classList.add('active');
    if (navBackdrop) navBackdrop.classList.add('active');
    document.body.classList.add('menu-open');
  };

  if (mobileToggle && navLinks) {
    mobileToggle.addEventListener('click', () => {
      const isExpanded = mobileToggle.getAttribute('aria-expanded') === 'true';
      if (isExpanded) {
        closeMobileMenu();
      } else {
        openMobileMenu();
      }
    });

    // Cerrar al tocar fuera del menú (en el fondo oscuro)
    if (navBackdrop) {
      navBackdrop.addEventListener('click', closeMobileMenu);
    }

    // Cerrar menú móvil al hacer clic en cualquier enlace
    navLinkItems.forEach(link => {
      link.addEventListener('click', closeMobileMenu);
    });

    // Cerrar si se presiona la tecla Escape
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && navLinks.classList.contains('active')) {
        closeMobileMenu();
      }
    });
  }

  // 4. Formulario de contacto — Generador de Consulta Oficial por WhatsApp (Alternativa A)
  if (contactForm && formFeedback) {
    const OFFICIAL_PHONE = '5492657281365';
    const userNameInput = document.getElementById('userName');
    const userEmailInput = document.getElementById('userEmail');
    const userInterestInput = document.getElementById('userInterest');
    const userMessageInput = document.getElementById('userMessage');
    const submitBtn = contactForm.querySelector('button[type="submit"]');
    const originalBtnHTML = submitBtn ? submitBtn.innerHTML : '<span>Iniciar Consulta por WhatsApp</span>';

    // Limpiar clases de error en tiempo real al escribir
    [userNameInput, userEmailInput, userInterestInput, userMessageInput].forEach((input) => {
      if (!input) return;
      input.addEventListener('input', () => {
        input.classList.remove('input-error');
      });
    });

    // Función auxiliar para renderizar el banner de feedback
    const renderFeedback = (isSuccess, title, message, fallbackUrl = '') => {
      formFeedback.classList.remove('active', 'error');

      const icon = isSuccess ? '✓' : '!';
      let linkHtml = '';
      if (isSuccess && fallbackUrl) {
        linkHtml = `<a href="${fallbackUrl}" target="_blank" rel="noopener noreferrer" class="form-feedback-link">¿No abrió WhatsApp automáticamente? Hacé clic aquí</a>`;
      }

      formFeedback.innerHTML = `
        <div class="feedback-icon">${icon}</div>
        <div>
          <strong>${title}</strong>
          <p>${message}</p>
          ${linkHtml}
        </div>
      `;

      if (isSuccess) {
        formFeedback.classList.add('active');
      } else {
        formFeedback.classList.add('active', 'error');
      }
    };

    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const nameVal = userNameInput ? userNameInput.value.trim() : '';
      const emailVal = userEmailInput ? userEmailInput.value.trim() : '';
      const interestVal = (userInterestInput && userInterestInput.value.trim()) 
        ? userInterestInput.value.trim() 
        : 'Asesoramiento general';
      const messageVal = userMessageInput ? userMessageInput.value.trim() : '';

      // Validación 1: Nombre completo
      if (!nameVal || nameVal.length < 2) {
        if (userNameInput) {
          userNameInput.classList.add('input-error');
          userNameInput.focus();
        }
        renderFeedback(false, 'Nombre requerido', 'Por favor, ingresá tu nombre completo para dirigirnos a vos.');
        return;
      }

      // Validación 2: Formato de correo electrónico
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailVal || !emailPattern.test(emailVal)) {
        if (userEmailInput) {
          userEmailInput.classList.add('input-error');
          userEmailInput.focus();
        }
        renderFeedback(false, 'Correo electrónico inválido', 'Por favor, ingresá un correo válido (ej: tu@email.com).');
        return;
      }

      // Validación 3: Detalle de consulta
      if (!messageVal || messageVal.length < 5) {
        if (userMessageInput) {
          userMessageInput.classList.add('input-error');
          userMessageInput.focus();
        }
        renderFeedback(false, 'Consulta requerida', 'Por favor, escribí los detalles o dudas de tu consulta.');
        return;
      }

      // Construcción del mensaje con la estructura oficial requerida
      const structuredLead = `(Email: ${emailVal}). Hola NO LIMITS, mi nombre es ${nameVal}. Me interesa: ${interestVal}. Mi consulta es: ${messageVal}`;
      const waURL = `https://wa.me/${OFFICIAL_PHONE}?text=${encodeURIComponent(structuredLead)}`;

      // Feedback visual de envío y redirección
      submitBtn.disabled = true;
      submitBtn.innerHTML = `
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="animation: spin 1s linear infinite;" aria-hidden="true">
          <circle cx="12" cy="12" r="10" stroke-opacity="0.25"></circle>
          <path d="M12 2a10 10 0 0 1 10 10"></path>
        </svg>
        <span>Abriendo WhatsApp...</span>
      `;

      renderFeedback(
        true,
        'Abriendo WhatsApp Oficial de NO LIMITS...',
        'Te estamos redirigiendo para que envíes tu consulta directamente con los datos cargados.',
        waURL
      );

      // Abrir WhatsApp en pestaña nueva respetando el evento directo del usuario
      window.open(waURL, '_blank', 'noopener,noreferrer');

      // Restaurar el botón tras la redirección
      setTimeout(() => {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtnHTML;
      }, 2500);

      // Limpieza controlada del formulario tras haber iniciado la consulta
      setTimeout(() => {
        contactForm.reset();
      }, 3500);
    });
  }

  // 5. Motor del Catálogo Dinámico (Filtros, Búsqueda, Empty State y Restablecer)
  const catalogGrid = document.getElementById('catalogGrid');
  const catalogSearchInput = document.getElementById('catalogSearchInput');
  const clearSearchBtn = document.getElementById('clearSearchBtn');
  const filterBtns = document.querySelectorAll('.filter-btn');
  const resultsCounter = document.getElementById('catalogResultsCounter');

  if (catalogGrid && typeof PRODUCTS_DATA !== 'undefined') {
    let currentCategory = 'all';
    let currentSearchQuery = '';

    // Función auxiliar para normalizar texto (sin tildes, minúsculas)
    const normalizeText = (text) => {
      return (text || '')
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '');
    };

    // Número oficial de WhatsApp de NO LIMITS (sin espacios ni símbolos)
    const WHATSAPP_PHONE = '5492657281365';

    // Plantilla HTML de tarjeta de producto con encaje estético
    const createProductCardHTML = (p) => {
      const imgClass = p.isPhoto ? 'product-photo-img' : 'product-svg-img';
      const messageText = p.waMessage || `Hola, quisiera consultar la disponibilidad de ${p.name}. ¿Me podrían informar el precio y las opciones disponibles?`;
      const encodedMsg = encodeURIComponent(messageText);
      const waURL = `https://wa.me/${WHATSAPP_PHONE}?text=${encodedMsg}`;

      return `
        <article class="product-card" data-category="${p.category}">
          <span class="product-tag">${p.tag}</span>
          <div class="product-image-wrap">
            <img src="${p.image}" alt="${p.name} NO LIMITS" class="${imgClass}" loading="lazy">
          </div>
          <div class="product-info">
            <h3 class="product-name">${p.name}</h3>
            <p class="product-spec">${p.description}</p>
            <div class="product-footer">
              <div class="product-price-box">
                <span class="price-label">Precio referencial</span>
                <span class="product-price">${p.price} <small class="price-currency">${p.priceRef || '(Ref.)'}</small></span>
              </div>
              <a href="${waURL}" 
                 target="_blank" 
                 rel="noopener noreferrer" 
                 class="btn-product-action" 
                 aria-label="Consultar disponibilidad de ${p.name}">
                <span>Consultar</span>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </a>
            </div>
          </div>
        </article>
      `;
    };

    // Plantilla del Estado Vacío cuando no hay resultados coincidentes
    const createEmptyStateHTML = () => {
      return `
        <div class="catalog-empty-state" role="status">
          <div class="empty-state-icon" aria-hidden="true">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="11" cy="11" r="8"></circle>
              <path d="m21 21-4.35-4.35"></path>
              <line x1="8" y1="8" x2="14" y2="14"></line>
              <line x1="14" y1="8" x2="8" y2="14"></line>
            </svg>
          </div>
          <h3 class="empty-state-title">Sin Coincidencias</h3>
          <p class="empty-state-text">
            No encontramos productos que coincidan con tu búsqueda. Podés intentar con otro término o restablecer para ver todas las líneas.
          </p>
          <button type="button" class="btn btn-gold" id="resetCatalogBtn">
            Restablecer Filtros
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M3 12a9 9 0 0 1 15-6.7L21 8"></path>
              <path d="M21 3v5h-5"></path>
              <path d="M21 12a9 9 0 0 1-15 6.7L3 16"></path>
              <path d="M3 21v-5h5"></path>
            </svg>
          </button>
        </div>
      `;
    };

    // Función unificada de filtrado, búsqueda y renderizado
    const updateCatalog = () => {
      const queryNorm = normalizeText(currentSearchQuery);

      const filtered = PRODUCTS_DATA.filter(product => {
        // Coincidencia por categoría
        const matchCategory = (currentCategory === 'all' || product.category === currentCategory);

        // Coincidencia por texto de búsqueda (nombre, descripción, categoría, marca)
        const nameNorm = normalizeText(product.name);
        const descNorm = normalizeText(product.description);
        const tagNorm = normalizeText(product.tag);
        const catLabelNorm = normalizeText(product.categoryLabel);
        const brandNorm = normalizeText(product.brand);

        const matchSearch = !queryNorm || 
          nameNorm.includes(queryNorm) || 
          descNorm.includes(queryNorm) || 
          tagNorm.includes(queryNorm) || 
          catLabelNorm.includes(queryNorm) ||
          brandNorm.includes(queryNorm);

        return matchCategory && matchSearch;
      });

      // Renderizado en la grilla
      if (filtered.length > 0) {
        catalogGrid.innerHTML = filtered.map(createProductCardHTML).join('');
      } else {
        catalogGrid.innerHTML = createEmptyStateHTML();
        const resetBtn = document.getElementById('resetCatalogBtn');
        if (resetBtn) {
          resetBtn.addEventListener('click', resetAllFilters);
        }
      }

      // Actualización del contador de resultados
      if (resultsCounter) {
        if (filtered.length === 1) {
          resultsCounter.innerHTML = `Mostrando <strong>1</strong> producto disponible`;
        } else if (filtered.length > 1) {
          resultsCounter.innerHTML = `Mostrando <strong>${filtered.length}</strong> productos disponibles`;
        } else {
          resultsCounter.innerHTML = `No se encontraron productos coincidentes`;
        }
      }

      // Botón de limpiar búsqueda
      if (clearSearchBtn) {
        if (currentSearchQuery.length > 0) {
          clearSearchBtn.classList.add('visible');
        } else {
          clearSearchBtn.classList.remove('visible');
        }
      }
    };

    // Función para restablecer todos los filtros
    const resetAllFilters = () => {
      currentCategory = 'all';
      currentSearchQuery = '';

      if (catalogSearchInput) {
        catalogSearchInput.value = '';
      }

      filterBtns.forEach(b => {
        b.classList.toggle('active', b.getAttribute('data-filter') === 'all');
      });

      updateCatalog();
    };

    // Eventos de botones de categoría (Mouse & Touch)
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentCategory = btn.getAttribute('data-filter') || 'all';
        updateCatalog();
      });
    });

    // Evento de búsqueda por texto en tiempo real (Mouse & Touch)
    if (catalogSearchInput) {
      catalogSearchInput.addEventListener('input', (e) => {
        currentSearchQuery = e.target.value.trim();
        updateCatalog();
      });

      catalogSearchInput.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
          catalogSearchInput.value = '';
          currentSearchQuery = '';
          updateCatalog();
        }
      });
    }

    // Botón para limpiar campo de búsqueda
    if (clearSearchBtn) {
      clearSearchBtn.addEventListener('click', () => {
        if (catalogSearchInput) {
          catalogSearchInput.value = '';
          catalogSearchInput.focus();
        }
        currentSearchQuery = '';
        updateCatalog();
      });
    }

    // Inicialización al cargar la página
    updateCatalog();
  }
});
