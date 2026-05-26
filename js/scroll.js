const header = document.querySelector('.header');

window.addEventListener('scroll', () => {

    const scrollY = window.scrollY;

    if (scrollY > 50) {
        header.classList.add('active');
        header.style.padding = "10px 0";
    } else {
        header.classList.remove('active');
        header.style.padding = "20px 0";
    }

});