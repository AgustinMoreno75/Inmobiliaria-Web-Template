/* ==============================================
   AM PROPIEDADES — MAIN JS
   ============================================== */

'use strict';

const navbar = document.getElementById('navbar');
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');
const navLinks = Array.from(document.querySelectorAll('.nav-link'));
const searchTabs = document.querySelectorAll('.search-tab');
const operationInput = document.getElementById('operacionInput');
const statNumbers = document.querySelectorAll('.stat-number');
const featuredProperties = document.getElementById('featuredProperties');
const testimonialsGrid = document.getElementById('testimonialsGrid');
const marketIndicators = document.getElementById('marketIndicators');
const marketUpdatedAt = document.getElementById('marketUpdatedAt');
const zonesLandingGrid = document.getElementById('zonesLandingGrid');
const zonesListingLinks = document.getElementById('zonesListingLinks');
const contactForm = document.getElementById('contactForm');
const formNote = document.getElementById('formNote');
const propertiesFilterForm = document.getElementById('propertiesFilterForm');
const propertiesResults = document.getElementById('propertiesResults');
const propertiesEmpty = document.getElementById('propertiesEmpty');
const listingUpdatedAt = document.getElementById('listingUpdatedAt');
const resultsCount = document.getElementById('resultsCount');
const resultsTitle = document.getElementById('resultsTitle');
const filtersReset = document.getElementById('filtersReset');
const resultsSort = document.getElementById('resultsSort');
const propertyDetail = document.getElementById('propertyDetail');
const propertyNotFound = document.getElementById('propertyNotFound');
const detailPageTitle = document.getElementById('detailPageTitle');
const detailPageIntro = document.getElementById('detailPageIntro');
const detailBackLink = document.getElementById('detailBackLink');
const whatsappFloat = document.getElementById('whatsappFloat');
const mobileWhatsappCta = document.getElementById('mobileWhatsappCta');
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const siteData = window.amData || { company: {}, market: {}, zones: [], properties: [], testimonials: [] };
const companyData = siteData.company || {};
const marketData = siteData.market || {};
const zonesData = Array.isArray(siteData.zones) ? siteData.zones : [];

const LISTING_KEYS = {
	op: 'operacion',
	q: 'ubicacion',
	t: 'tipo',
	pmax: 'precio',
	beds: 'dormitorios',
	baths: 'banos',
	area: 'superficie',
	sort: 'sort'
};

const normalizeText = (value) => String(value || '')
	.toLowerCase()
	.normalize('NFD')
	.replace(/[\u0300-\u036f]/g, '')
	.trim();

const resolveAssetUrl = (value) => {
	const source = String(value || '').trim();

	if (!source) {
		return '';
	}

	if (/^https?:\/\//i.test(source)) {
		return source;
	}

	return `${window.location.origin}/${source.replace(/^\/+/, '')}`;
};

const propertyOperation = (status) => normalizeText(status) === 'venta' ? 'comprar' : 'alquilar';
const getSearchParams = () => new URLSearchParams(window.location.search);
const formatCount = (value, label) => `${value.toLocaleString('es-AR')} ${label}`;
const buildMapUrl = (query) => `https://www.google.com/maps?q=${encodeURIComponent(query)}&output=embed`;
const isHomePage = () => Boolean(document.getElementById('inicio'));
const formatDateEs = (value) => {
	if (!value) {
		return 'No informado';
	}

	const parsed = value instanceof Date ? value : new Date(value);
	if (Number.isNaN(parsed.getTime())) {
		return String(value);
	}

	return parsed.toLocaleDateString('es-AR', {
		day: '2-digit',
		month: '2-digit',
		year: 'numeric'
	});
};

const isListingsPage = () => /propiedades\.html$/i.test(window.location.pathname);
const isPropertyDetailPage = () => /propiedad\.html$/i.test(window.location.pathname);
const isZoneLandingPage = () => /zona-[a-z0-9-]+\.html$/i.test(window.location.pathname);

const setActiveNavLink = (nextActiveLink) => {
	navLinks.forEach((link) => {
		link.classList.toggle('active', link === nextActiveLink);
	});
};

const findNavLink = (matcher) => navLinks.find((link) => matcher(link.getAttribute('href') || '')) || null;

const getHomeScrollSections = () => {
	const sections = [
		{ selector: '#inicio', link: findNavLink((href) => href === 'index.html' || href === '/' || href === '') },
		{ selector: '#destacadas', link: findNavLink((href) => /propiedades\.html$/i.test(href)) },
		{ selector: '#zonas-home', link: findNavLink((href) => href.includes('#zonas-home')) },
		{ selector: '#servicios-home', link: findNavLink((href) => href.includes('#servicios-home')) },
		{ selector: '#nosotros-home', link: findNavLink((href) => href.includes('#nosotros-home')) },
		{ selector: '#testimonios', link: findNavLink((href) => href.includes('#nosotros-home')) },
		{ selector: '#listar', link: findNavLink((href) => href.includes('#contacto-home')) },
		{ selector: '#contacto-home', link: findNavLink((href) => href.includes('#contacto-home')) }
	];

	return sections
		.map((item) => ({ ...item, element: document.querySelector(item.selector) }))
		.filter((item) => item.link && item.element);
};

const syncActiveNavLink = () => {
	if (!navLinks.length) {
		return;
	}

	if (isHomePage()) {
		const sections = getHomeScrollSections();
		const activationPoint = window.scrollY + (navbar ? navbar.offsetHeight : 0) + 120;
		let currentSection = sections[0] || null;

		sections.forEach((section) => {
			if (section.element.offsetTop <= activationPoint) {
				currentSection = section;
			}
		});

		if (currentSection && currentSection.link) {
			setActiveNavLink(currentSection.link);
		}

		return;
	}

	if (isListingsPage() || isPropertyDetailPage()) {
		setActiveNavLink(findNavLink((href) => /propiedades\.html$/i.test(href)));
		return;
	}

	if (isZoneLandingPage()) {
		setActiveNavLink(findNavLink((href) => href.includes('#zonas-home') || href.includes('zona-')));
		return;
	}

	setActiveNavLink(findNavLink((href) => href === 'index.html' || href === '/' || href === ''));
};

const isSafeListingUrl = (candidate) => {
	if (!candidate) {
		return false;
	}

	return /^(\.?\/)?propiedades\.html(\?.*)?$/i.test(candidate.trim());
};

const getListingReturnUrl = () => {
	const params = getSearchParams();
	const fromParam = params.get('from');
	const stored = window.sessionStorage ? window.sessionStorage.getItem('am:lastListingUrl') : '';

	if (isSafeListingUrl(fromParam)) {
		return fromParam;
	}

	if (isSafeListingUrl(stored)) {
		return stored;
	}

	return 'propiedades.html';
};

const buildPropertyUrl = (property) => {
	let url = `propiedad.html?id=${property.id}`;

	if (isListingsPage()) {
		const returnTo = `propiedades.html${window.location.search || ''}`;
		url += `&from=${encodeURIComponent(returnTo)}`;
	}

	return url;
};

const buildPropertyMeta = (property) => {
	const rooms = property.beds > 0 ? `${property.beds} dorm` : 'Uso flexible';
	const baths = property.baths > 0 ? `${property.baths} baños` : 'Sin baño';

	return `
		<div class="property-meta-item">
			<span>Ambientes</span>
			<strong>${rooms}</strong>
		</div>
		<div class="property-meta-item">
			<span>Baños</span>
			<strong>${baths}</strong>
		</div>
		<div class="property-meta-item">
			<span>Superficie</span>
			<strong>${property.area}</strong>
		</div>
	`;
};

const buildPropertyTraceability = (property) => {
	const ref = property.referenceCode || `AM-${String(property.id || '').padStart(4, '0')}`;
	const updated = formatDateEs(property.updatedAt);

	return `
		<p class="property-traceability">Ref ${ref} · Actualizado ${updated}</p>
	`;
};

const buildPropertyCard = (property) => `
	<article class="property-card reveal-card">
		<div class="property-media">
			<img src="${property.image}" alt="${property.title} en ${property.location}" loading="lazy" decoding="async" width="800" height="560">
			<span class="property-badge">${property.status}</span>
			<span class="property-tag">${property.tag}</span>
		</div>
		<div class="property-body">
			<div class="property-price">${property.price}</div>
			<h3 class="property-title">${property.title}</h3>
			<p class="property-location">${property.location}</p>
			${buildPropertyTraceability(property)}
			<div class="property-meta">${buildPropertyMeta(property)}</div>
			<a class="property-link" href="${buildPropertyUrl(property)}">Ver detalles <span aria-hidden="true">+</span></a>
		</div>
	</article>
`;

const renderMarketIndicators = () => {
	if (!marketIndicators) {
		return;
	}

	const indicatorCards = [
		{ label: 'Dólar Oficial', value: `$${marketData.dollarOfficialBuy || '--'} / $${marketData.dollarOfficialSell || '--'}` },
		{ label: 'Dólar Blue', value: `$${marketData.dollarBlueBuy || '--'} / $${marketData.dollarBlueSell || '--'}` },
		{ label: 'Valor medio venta', value: marketData.avgSaleM2 || '--' },
		{ label: 'Renta anual estimada', value: marketData.avgRentYield || '--' },
		{ label: 'Tiempo medio de cierre', value: marketData.medianDaysOnMarket || '--' },
		{ label: 'Avisos activos', value: marketData.activeListings ? formatCount(marketData.activeListings, 'avisos') : '--' }
	];

	marketIndicators.innerHTML = indicatorCards.map((item) => `
		<article class="market-card reveal-card">
			<span>${item.label}</span>
			<strong>${item.value}</strong>
		</article>
	`).join('');

	if (marketUpdatedAt) {
		marketUpdatedAt.textContent = `Última actualización: ${formatDateEs(marketData.updatedAt)}`;
	}
};

const buildZoneCard = (zone) => `
	<article class="zone-card reveal-card">
		<p class="section-kicker">Zona</p>
		<h3>${zone.name}</h3>
		<p>${zone.highlight}</p>
		<div class="zone-actions">
			<a class="btn-outline" href="${zone.listingUrl}">Ver avisos</a>
			<a class="btn-primary" href="${zone.landingUrl}">Landing local</a>
		</div>
	</article>
`;

let revealObserver;

const initRevealOnScroll = () => {
	const revealTargets = Array.from(document.querySelectorAll('.reveal-block, .reveal-card'));

	if (!revealTargets.length) {
		return;
	}

	if (prefersReducedMotion) {
		revealTargets.forEach((element) => {
			element.classList.add('is-visible');
		});
		return;
	}

	if (!revealObserver) {
		revealObserver = new IntersectionObserver((entries) => {
			entries.forEach((entry) => {
				if (!entry.isIntersecting) {
					return;
				}

				entry.target.classList.add('is-visible');
				revealObserver.unobserve(entry.target);
			});
		}, {
			root: null,
			threshold: 0.16,
			rootMargin: '0px 0px -8% 0px'
		});
	}

	revealTargets.forEach((element, index) => {
		if (!element.dataset.revealBound) {
			element.dataset.revealBound = 'true';
			element.style.transitionDelay = `${Math.min(index % 6, 5) * 65}ms`;
			revealObserver.observe(element);
		}
	});
};

const renderZoneLandings = () => {
	if (zonesLandingGrid) {
		zonesLandingGrid.innerHTML = zonesData.map((zone) => buildZoneCard(zone)).join('');
	}

	if (zonesListingLinks) {
		zonesListingLinks.innerHTML = zonesData.map((zone) => buildZoneCard(zone)).join('');
	}
};

const syncFloatingContact = () => {
	const whatsappHref = companyData.whatsapp
		? `https://wa.me/${companyData.whatsapp}?text=Hola%20AM%20Propiedades,%20quiero%20asesoramiento`
		: '';

	if (whatsappFloat) {
		const icon = whatsappFloat.querySelector('i');

		if (whatsappHref) {
			whatsappFloat.href = whatsappHref;
			whatsappFloat.setAttribute('target', '_blank');
			whatsappFloat.setAttribute('rel', 'noreferrer');
			whatsappFloat.setAttribute('aria-label', 'Contactar por WhatsApp');
		} else {
			if (icon) {
				icon.classList.remove('fa-whatsapp');
				icon.classList.add('fa-envelope');
			}

			whatsappFloat.href = companyData.email ? `mailto:${companyData.email}` : 'index.html#contacto-home';
			whatsappFloat.removeAttribute('target');
			whatsappFloat.removeAttribute('rel');
			whatsappFloat.setAttribute('aria-label', 'Contactar por email');
		}
	}

	if (mobileWhatsappCta) {
		if (whatsappHref) {
			mobileWhatsappCta.href = whatsappHref;
			mobileWhatsappCta.setAttribute('target', '_blank');
			mobileWhatsappCta.setAttribute('rel', 'noreferrer');
		} else {
			mobileWhatsappCta.href = companyData.email ? `mailto:${companyData.email}` : 'index.html#contacto-home';
			mobileWhatsappCta.removeAttribute('target');
			mobileWhatsappCta.removeAttribute('rel');
		}
	}
};

const handleNavScroll = () => {
	if (!navbar) {
		return;
	}

	if (window.scrollY > 60) {
		navbar.classList.add('scrolled');
	} else {
		navbar.classList.remove('scrolled');
	}
};

const handleNavState = () => {
	handleNavScroll();
	syncActiveNavLink();
};

window.addEventListener('scroll', handleNavState, { passive: true });
handleNavState();

if (navToggle && navMenu) {
	navToggle.addEventListener('click', () => {
		const isOpen = navMenu.classList.toggle('open');
		navToggle.classList.toggle('active', isOpen);
		navToggle.setAttribute('aria-expanded', String(isOpen));
		document.body.style.overflow = isOpen ? 'hidden' : '';
	});
}

navLinks.forEach((link) => {
	link.addEventListener('click', () => {
		if (!navMenu || !navToggle) {
			return;
		}

		navMenu.classList.remove('open');
		navToggle.classList.remove('active');
		navToggle.setAttribute('aria-expanded', 'false');
		document.body.style.overflow = '';

		window.setTimeout(syncActiveNavLink, 10);
	});
});

document.addEventListener('click', (event) => {
	if (!navbar || !navMenu || !navToggle) {
		return;
	}

	if (!navbar.contains(event.target) && navMenu.classList.contains('open')) {
		navMenu.classList.remove('open');
		navToggle.classList.remove('active');
		navToggle.setAttribute('aria-expanded', 'false');
		document.body.style.overflow = '';
	}
});

searchTabs.forEach((tab) => {
	tab.addEventListener('click', () => {
		searchTabs.forEach((item) => {
			item.classList.remove('active');
			item.setAttribute('aria-selected', 'false');
		});

		tab.classList.add('active');
		tab.setAttribute('aria-selected', 'true');

		if (operationInput) {
			operationInput.value = tab.dataset.type || 'comprar';
		}
	});
});

const renderHomeProperties = () => {
	if (featuredProperties) {
		featuredProperties.innerHTML = siteData.properties.slice(0, 6).map(buildPropertyCard).join('');
	}
};

const renderHomeTestimonials = () => {
	if (!testimonialsGrid) {
		return;
	}

	testimonialsGrid.innerHTML = siteData.testimonials.map((item) => `
		<article class="testimonial-card reveal-card">
			<div class="testimonial-mark">"</div>
			<p class="testimonial-quote">${item.quote}</p>
			<div class="testimonial-author">${item.author}</div>
			<div class="testimonial-detail">${item.detail}</div>
		</article>
	`).join('');
};

renderHomeProperties();
renderHomeTestimonials();
renderMarketIndicators();
renderZoneLandings();
initRevealOnScroll();

const getQueryValue = (params, shortKey) => params.get(shortKey) ?? params.get(LISTING_KEYS[shortKey]);

const getListingFilters = () => {
	if (!propertiesFilterForm) {
		return {};
	}

	const formData = new FormData(propertiesFilterForm);

	return {
		operacion: normalizeText(formData.get('operacion')),
		ubicacion: normalizeText(formData.get('ubicacion')),
		tipo: normalizeText(formData.get('tipo')),
		precio: Number.parseInt(formData.get('precio'), 10) || null,
		dormitorios: Number.parseInt(formData.get('dormitorios'), 10) || null,
		banos: Number.parseInt(formData.get('banos'), 10) || null,
		superficie: Number.parseInt(formData.get('superficie'), 10) || null,
		sort: normalizeText(resultsSort ? resultsSort.value : 'recientes') || 'recientes'
	};
};

const propertyMatchesFilters = (property, filters) => {
	const haystack = normalizeText(`${property.location} ${property.neighborhood} ${property.address} ${property.title}`);

	if (filters.operacion && propertyOperation(property.status) !== filters.operacion) {
		return false;
	}

	if (filters.ubicacion && !haystack.includes(filters.ubicacion)) {
		return false;
	}

	if (filters.tipo && normalizeText(property.type) !== filters.tipo) {
		return false;
	}

	if (filters.precio && property.priceValue > filters.precio) {
		return false;
	}

	if (filters.dormitorios && property.beds < filters.dormitorios) {
		return false;
	}

	if (filters.banos && property.baths < filters.banos) {
		return false;
	}

	if (filters.superficie && property.areaValue < filters.superficie) {
		return false;
	}

	return true;
};

const sortProperties = (items, sort) => {
	const list = [...items];

	switch (sort) {
	case 'precio-asc':
		return list.sort((a, b) => a.priceValue - b.priceValue);
	case 'precio-desc':
		return list.sort((a, b) => b.priceValue - a.priceValue);
	case 'superficie-asc':
		return list.sort((a, b) => a.areaValue - b.areaValue);
	case 'superficie-desc':
		return list.sort((a, b) => b.areaValue - a.areaValue);
	case 'recientes':
	default:
		return list.sort((a, b) => (b.id || 0) - (a.id || 0));
	}
};

const syncListingFormFromUrl = () => {
	if (!propertiesFilterForm) {
		return;
	}

	const params = getSearchParams();

	const values = {
		operacion: getQueryValue(params, 'op'),
		ubicacion: getQueryValue(params, 'q'),
		tipo: getQueryValue(params, 't'),
		precio: getQueryValue(params, 'pmax'),
		dormitorios: getQueryValue(params, 'beds'),
		banos: getQueryValue(params, 'baths'),
		superficie: getQueryValue(params, 'area')
	};

	Object.entries(values).forEach(([field, value]) => {
		const input = propertiesFilterForm.elements.namedItem(field);
		if (input && value !== null) {
			input.value = value;
		}
	});

	if (resultsSort) {
		const sort = getQueryValue(params, 'sort');
		if (sort) {
			resultsSort.value = sort;
		}
	}
};

const updateListingUrl = (filters) => {
	const params = new URLSearchParams();

	if (filters.operacion) {
		params.set('op', filters.operacion);
	}
	if (filters.ubicacion) {
		params.set('q', filters.ubicacion);
	}
	if (filters.tipo) {
		params.set('t', filters.tipo);
	}
	if (filters.precio) {
		params.set('pmax', String(filters.precio));
	}
	if (filters.dormitorios) {
		params.set('beds', String(filters.dormitorios));
	}
	if (filters.banos) {
		params.set('baths', String(filters.banos));
	}
	if (filters.superficie) {
		params.set('area', String(filters.superficie));
	}
	if (filters.sort && filters.sort !== 'recientes') {
		params.set('sort', filters.sort);
	}

	const nextUrl = params.toString() ? `${window.location.pathname}?${params.toString()}` : window.location.pathname;
	window.history.replaceState({}, '', nextUrl);

	if (window.sessionStorage && isListingsPage()) {
		window.sessionStorage.setItem('am:lastListingUrl', `propiedades.html${window.location.search}`);
	}
};

const renderListingResults = () => {
	if (!propertiesResults) {
		return;
	}

	const filters = getListingFilters();
	const matches = siteData.properties.filter((property) => propertyMatchesFilters(property, filters));
	const sortedMatches = sortProperties(matches, filters.sort);

	propertiesResults.innerHTML = sortedMatches.map(buildPropertyCard).join('');
	propertiesResults.hidden = sortedMatches.length === 0;

	if (propertiesEmpty) {
		propertiesEmpty.hidden = sortedMatches.length > 0;
	}

	if (resultsCount) {
		resultsCount.textContent = formatCount(sortedMatches.length, sortedMatches.length === 1 ? 'propiedad' : 'propiedades');
	}

	if (resultsTitle) {
		resultsTitle.textContent = filters.operacion === 'alquilar'
			? 'Propiedades en alquiler'
			: filters.operacion === 'comprar'
				? 'Propiedades en venta'
				: 'Propiedades disponibles';
	}

	if (listingUpdatedAt) {
		const lastUpdated = sortedMatches
			.map((item) => new Date(item.updatedAt))
			.filter((date) => !Number.isNaN(date.getTime()))
			.sort((a, b) => b - a)[0];

		listingUpdatedAt.textContent = `Última actualización del feed: ${lastUpdated ? formatDateEs(lastUpdated) : 'No informado'}`;
	}

	initRevealOnScroll();

	updateListingUrl(filters);
};

if (propertiesFilterForm && propertiesResults) {
	syncListingFormFromUrl();
	renderListingResults();

	let typingTimer;
	const triggerRender = () => renderListingResults();

	propertiesFilterForm.addEventListener('submit', (event) => {
		event.preventDefault();
		triggerRender();
	});

	propertiesFilterForm.addEventListener('change', triggerRender);

	propertiesFilterForm.addEventListener('input', (event) => {
		if (event.target && event.target.name === 'ubicacion') {
			window.clearTimeout(typingTimer);
			typingTimer = window.setTimeout(triggerRender, 220);
		}
	});

	if (resultsSort) {
		resultsSort.addEventListener('change', triggerRender);
	}

	if (filtersReset) {
		filtersReset.addEventListener('click', () => {
			window.setTimeout(() => {
				if (resultsSort) {
					resultsSort.value = 'recientes';
				}
				window.history.replaceState({}, '', window.location.pathname);
				triggerRender();
			}, 0);
		});
	}
}

const buildSpecs = (property) => {
	const items = [
		['Referencia', property.referenceCode || `AM-${String(property.id || '').padStart(4, '0')}`],
		['Operación', property.status],
		['Tipo', property.type],
		['Ubicación', property.location],
		['Barrio/Zona', property.neighborhood],
		['Dormitorios', property.beds || 'Flexible'],
		['Baños', property.baths || 'Sin baño'],
		['Cocheras', property.garage || 'No informa'],
		['Superficie', property.area],
		['Publicado', formatDateEs(property.publishedAt)],
		['Actualizado', formatDateEs(property.updatedAt)],
		['Fuente', property.source || 'AM Propiedades']
	];

	return items.map(([label, value]) => `
		<div class="detail-spec-item">
			<span>${label}</span>
			<strong>${value}</strong>
		</div>
	`).join('');
};

const upsertMeta = (selector, attrName, attrValue, content) => {
	let element = document.head.querySelector(selector);
	if (!element) {
		element = document.createElement('meta');
		element.setAttribute(attrName, attrValue);
		document.head.appendChild(element);
	}
	element.setAttribute('content', content);
};

const upsertCanonical = (href) => {
	let canonical = document.head.querySelector('link[rel="canonical"]');
	if (!canonical) {
		canonical = document.createElement('link');
		canonical.setAttribute('rel', 'canonical');
		document.head.appendChild(canonical);
	}
	canonical.setAttribute('href', href);
};

const renderPropertyDetailPage = () => {
	if (!propertyDetail) {
		return;
	}

	const params = getSearchParams();
	const rawId = params.get('id') || params.get('ref');
	const rawSlug = params.get('slug');
	const backToResults = getListingReturnUrl();
	const property = siteData.properties.find((item) => String(item.id) === rawId || item.slug === rawSlug);

	if (detailBackLink) {
		detailBackLink.href = backToResults;
	}

	if (!property) {
		propertyDetail.hidden = true;
		if (propertyNotFound) {
			propertyNotFound.hidden = false;
		}
		return;
	}

	const gallery = property.gallery && property.gallery.length ? property.gallery : [property.image];
	const features = (property.features || []).map((feature) => `<li>${feature}</li>`).join('');

	propertyDetail.innerHTML = `
		<div class="detail-main">
			<div class="detail-gallery">
				<div class="detail-main-image-wrap">
					<img class="detail-main-image" id="detailMainImage" src="${gallery[0]}" alt="${property.title}" loading="eager" fetchpriority="high" decoding="async" width="800" height="560">
				</div>
				<div class="detail-thumbs">
					${gallery.map((image, index) => `
						<button class="detail-thumb${index === 0 ? ' active' : ''}" type="button" data-image="${image}" aria-label="Ver imagen ${index + 1}">
							<img src="${image}" alt="Vista ${index + 1} de ${property.title}" loading="lazy" decoding="async" width="240" height="160">
						</button>
					`).join('')}
				</div>
			</div>

			<div class="detail-content-card">
				<div class="detail-header">
					<div>
						<p class="section-kicker">${property.status} · ${property.tag}</p>
						<h2 class="detail-title">${property.title}</h2>
						<p class="detail-address">${property.address}</p>
					</div>
					<div class="detail-price">${property.price}</div>
				</div>
				<p class="detail-description">${property.description}</p>
				<div class="detail-specs-grid">${buildSpecs(property)}</div>
			</div>

			<div class="detail-content-card">
				<h3 class="detail-card-title">Características destacadas</h3>
				<ul class="features-list">${features}</ul>
			</div>

			<div class="detail-content-card">
				<h3 class="detail-card-title">Ubicación y entorno</h3>
				<div class="map-frame-wrap">
					<iframe class="map-frame" src="${buildMapUrl(property.mapQuery)}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" title="Mapa de ${property.title}"></iframe>
				</div>
			</div>
		</div>

		<aside class="detail-sidebar">
			<div class="detail-side-card">
				<h3 class="detail-card-title">Gestión comercial</h3>
				<p class="detail-side-copy">Coordiná una visita o pedí más información sobre esta propiedad con el equipo de AM Propiedades.</p>
				<a class="btn-primary detail-side-button" href="mailto:${companyData.email || 'ventas@ampropiedades.com'}?subject=${encodeURIComponent(`Consulta por ${property.title}`)}">Solicitar información</a>
				<a class="btn-outline detail-side-button" href="${backToResults}">Volver al listado</a>
			</div>
		</aside>
	`;

	if (detailPageTitle) {
		detailPageTitle.textContent = property.title;
	}

	if (detailPageIntro) {
		detailPageIntro.textContent = `${property.location} · ${property.status} · ${property.area}`;
	}

	document.title = `${property.title} | AM Propiedades`;
	const seoDescription = `${property.title} en ${property.location}. ${property.price}. ${property.area}. ${property.description}`;
	upsertMeta('meta[name="description"]', 'name', 'description', seoDescription.slice(0, 157));
	upsertMeta('meta[property="og:title"]', 'property', 'og:title', `${property.title} | AM Propiedades`);
	upsertMeta('meta[property="og:description"]', 'property', 'og:description', seoDescription.slice(0, 157));
	upsertMeta('meta[property="og:image"]', 'property', 'og:image', resolveAssetUrl(property.image));
	upsertMeta('meta[property="og:url"]', 'property', 'og:url', `${window.location.origin}${window.location.pathname}?id=${property.id}`);
	upsertCanonical(`${window.location.origin}${window.location.pathname}?id=${property.id}`);

	const mainImage = document.getElementById('detailMainImage');
	propertyDetail.querySelectorAll('.detail-thumb').forEach((button) => {
		button.addEventListener('click', () => {
			propertyDetail.querySelectorAll('.detail-thumb').forEach((thumb) => thumb.classList.remove('active'));
			button.classList.add('active');

			if (mainImage) {
				mainImage.src = button.dataset.image;
			}
		});
	});

	initRevealOnScroll();
};

renderPropertyDetailPage();

if (contactForm) {
	contactForm.addEventListener('submit', (event) => {
		event.preventDefault();

		const formData = new FormData(contactForm);
		const nombre = formData.get('nombre');
		const telefono = formData.get('telefono');
		const email = formData.get('email');
		const interes = formData.get('interes');
		const mensaje = formData.get('mensaje');

		const subject = encodeURIComponent(`Consulta web AM Propiedades - ${interes}`);
		const body = encodeURIComponent(
			`Nombre: ${nombre}\nTeléfono: ${telefono}\nEmail: ${email}\nInterés: ${interes}\n\nMensaje:\n${mensaje}`
		);

		window.location.href = `mailto:${companyData.email || 'ventas@ampropiedades.com'}?subject=${subject}&body=${body}`;

		if (formNote) {
			formNote.textContent = companyData.whatsapp
				? 'Se abrió tu cliente de email con la consulta precargada. Si preferís respuesta inmediata, usá el botón flotante de WhatsApp.'
				: `Se abrió tu cliente de email con la consulta precargada. Si necesitás acelerar la respuesta, escribinos directamente a ${companyData.email || 'ventas@ampropiedades.com'}.`;
		}
	});
}

syncFloatingContact();

const animateCount = (element) => {
	const rawText = element.textContent.trim();
	const numericValue = Number.parseInt(rawText.replace(/\D/g, ''), 10);

	if (!numericValue) {
		return;
	}

	const hasPlus = rawText.includes('+');
	const duration = 1400;
	const startTime = performance.now();

	const update = (currentTime) => {
		const progress = Math.min((currentTime - startTime) / duration, 1);
		const eased = 1 - Math.pow(1 - progress, 3);
		const currentValue = Math.floor(numericValue * eased);

		element.textContent = `${currentValue.toLocaleString('es-AR')}${hasPlus ? '+' : ''}`;

		if (progress < 1) {
			window.requestAnimationFrame(update);
		}
	};

	window.requestAnimationFrame(update);
};

if (statNumbers.length && !prefersReducedMotion) {
	const statsObserver = new IntersectionObserver((entries, observer) => {
		entries.forEach((entry) => {
			if (!entry.isIntersecting) {
				return;
			}

			statNumbers.forEach((stat) => animateCount(stat));
			observer.disconnect();
		});
	}, { threshold: 0.45 });

	statsObserver.observe(statNumbers[0]);
}
