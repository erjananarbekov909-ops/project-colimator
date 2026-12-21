// Навигация ARSENAL — работает на всех страницах проекта
const navHeader = document.querySelector('#siteHeader');

const generateHeader = () => {
    if (!navHeader) return;

    const headerContainer = navHeader.querySelector('.header-container');
    if (!headerContainer) return;

    // Если на странице ещё нет меню (например, catalog.html), создаём его.
    let navigation = headerContainer.querySelector('.main-nav');

    if (!navigation) {
        navigation = document.createElement('nav');
        navigation.className = 'main-nav';
        navigation.setAttribute('aria-label', 'Главное меню');
        navigation.innerHTML = `
            <a href="index.html" class="nav-link">Главная</a>
            <a href="catalog.html" class="nav-link">Каталог</a>
            <a href="catalog.html#accessories" class="nav-link">Обвесы</a>
            <a href="index.html#about" class="nav-link">О нас</a>
            <a href="index.html#contacts" class="nav-link">Контакты</a>
        `;

        const headerActions = headerContainer.querySelector('.header-actions');
        if (headerActions) {
            headerContainer.insertBefore(navigation, headerActions);
        } else {
            headerContainer.appendChild(navigation);
        }
    }

    // Пути относительные — сайт работает и в корне, и внутри папки проекта.
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const links = headerContainer.querySelectorAll('.main-nav a[href]');

    links.forEach((link) => {
        let href = link.getAttribute('href');

        // Раздел «Обвесы» находится в каталоге.
        if (href === '#accessories') {
            href = 'catalog.html#accessories';
            link.setAttribute('href', href);
        }

        const page = href.split('#')[0] || currentPage;

        if (href.startsWith('/')) {
            href = href.slice(1);
            link.setAttribute('href', href);
        }

        link.classList.toggle(
            'active',
            page === currentPage && !href.includes('#')
        );
    });
};

generateHeader();
