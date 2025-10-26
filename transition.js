// ✅ transition.js (NA-AYOS NA VERSION)

document.addEventListener('DOMContentLoaded', () => {
    document.body.style.opacity = 1;
    const allLinks = document.querySelectorAll('a:not([target="_blank"]):not([href^="#"]):not([href*="javascript:"])');

    allLinks.forEach(link => {
        link.addEventListener('click', (event) => {
            if (event.ctrlKey || event.metaKey || event.shiftKey) {
                return;
            }
            const destination = link.href;
            if (destination && window.location.href !== destination) {
                event.preventDefault();
                document.body.classList.add('page-is-leaving');
                setTimeout(() => {
                    window.location.href = destination;
                }, 250);
            }
        });
    });
});