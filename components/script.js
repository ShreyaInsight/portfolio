window.addEventListener('scroll', function() {
        const header = document.getElementById('main-header');
        if (window.scrollY > 0) {
            header.style.background = '#0a0c1b'; // Use the correct color
        } else {
            header.style.background = 'transparent';
        }
    });