document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================
        APERTURA / CHIUSURA SIDEBAR PRINCIPALE
       ========================================== */
    const hamburgerBtn = document.querySelector('.sideNavigation');
    const closeBtn = document.querySelector('.closeButton');
    const sidenav = document.querySelector('.sidenav');
    const overlay = document.querySelector('.overlay');

    function toggleSidebar() {
        sidenav.classList.toggle('is-open');
        overlay.classList.toggle('is-open');

        if (sidenav.classList.contains('is-open')) {
            document.body.style.setProperty('overflow', 'hidden', 'important');
            document.documentElement.style.setProperty('overflow', 'hidden', 'important');
        } else {
            document.body.style.overflow = '';
            document.documentElement.style.overflow = '';
        }
    }

    if (hamburgerBtn) hamburgerBtn.addEventListener('click', toggleSidebar);

    if (closeBtn) closeBtn.addEventListener('click', toggleSidebar);

    /* ==========================================
        GESTIONE DELLE TENDINE INTERNE
       ========================================== */
    const dropdownToggles = document.querySelectorAll('.navDropdown');

    dropdownToggles.forEach(toggle => {
        toggle.addEventListener('click', function (e) {
            e.preventDefault();

            const dropdownContent = this.nextElementSibling;
            const arrow = this.querySelector('.arrow');

            if (dropdownContent) {
                dropdownContent.classList.toggle('is-open');
            }

            if (arrow) {
                arrow.classList.toggle('is-active');
            }

            this.classList.toggle('is-active');
        });
    });

});