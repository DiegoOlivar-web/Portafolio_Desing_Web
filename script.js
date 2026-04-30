document.addEventListener('DOMContentLoaded', () => {
    
    // Menú Hamburguesa
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');
    const navbar = document.querySelector('.navbar');

    if (hamburger) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        // Cerrar menú al hacer clic en un enlace
        document.querySelectorAll('.nav-links a').forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }

    // Animación de Show/Hide Header al hacer scroll
    let lastScrollTop = 0;
    let isScrolling = false;

    window.addEventListener('scroll', () => {
        if (isScrolling) return;
        isScrolling = true;

        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        if (scrollTop > lastScrollTop && scrollTop > 100) {
            // Scroll hacia abajo
            navbar.classList.add('hidden');
        } else {
            // Scroll hacia arriba
            navbar.classList.remove('hidden');
        }

        lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;

        setTimeout(() => {
            isScrolling = false;
        }, 100);
    });

    // Slider del Hero (El grande del inicio)
    const heroSwiper = new Swiper('.heroSwiper', {
        loop: true,
        autoplay: {
            delay: 4000,
            disableOnInteraction: false,
        },
        navigation: {
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev',
        },
    });

    // Slider de Proyectos (Muestra parte de la siguiente imagen)
    const projectSwiper = new Swiper('.projectSwiper', {
        slidesPerView: 1.5,
        spaceBetween: 30,
        loop: true,
        centeredSlides: true,
        autoplay: {
            delay: 3000,
        },
        breakpoints: {
            768: { slidesPerView: 2.5 }
        }
    });

    // Slider de Agencia (Texto + Ilustración)
    const agenciaSwiper = new Swiper('.agenciaSwiper', {
        slidesPerView: 1,
        spaceBetween: 20,
        loop: true,
        navigation: true,
    });

    // Slider de Servicios (Varias tarjetas pequeñas)
    const servicesSwiper = new Swiper('.servicesSwiper', {
        slidesPerView: 2,
        spaceBetween: 20,
        loop: true,
        breakpoints: {
            768: { slidesPerView: 4 }
        }
    });

    // Carrusel de Clientes/Marcas (bucle lento)
    const clientesSwiper = new Swiper('.clientes-carousel', {
        slidesPerView: 1,
        spaceBetween: 20,
        loop: true,
        speed: 800,
        autoplay: {
            delay: 3,
            disableOnInteraction: false,
        },
        freeMode: false,
        freeModeMomentum: false,
        grabCursor: false,
        allowTouchMove: false,
        breakpoints: {
            300: { slidesPerView: 1 },
            480: { slidesPerView: 2 },
            520: { slidesPerView: 3 },
            768: { slidesPerView: 4 },
            875: { slidesPerView: 5 },
            992: { slidesPerView: 6 }
        }
    });

    // Sección HABLAMOS vínculo WhatsApp/Email
    const firstName = document.getElementById('firstName');
    const lastName = document.getElementById('lastName');
    const email = document.getElementById('email');
    const message = document.getElementById('message');
    const whatsappBtn = document.getElementById('whatsappBtn');
    const emailBtn = document.getElementById('emailBtn');

    function toggleContactButtons() {
        const requiredFilled = firstName.value.trim() !== '' && lastName.value.trim() !== '' && message.value.trim() !== '';
        whatsappBtn.disabled = !requiredFilled;
        emailBtn.disabled = !requiredFilled;
    }

    [firstName, lastName, message].forEach(el => el.addEventListener('input', toggleContactButtons));

    whatsappBtn.addEventListener('click', () => {
        const text = `¡Buen día! Me llamo ${firstName.value.trim()} ${lastName.value.trim()} y me comunico por la siguiente consulta: ${message.value.trim()}`;
        const phone = '51922787599';
        const url = `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
        window.open(url, '_blank');
    });

    emailBtn.addEventListener('click', () => {
        const subject = encodeURIComponent('Consulta desde el sitio web');
        const body = encodeURIComponent(`¡Buen día! Me llamo ${firstName.value.trim()} ${lastName.value.trim()}.\n\nConsulta: ${message.value.trim()}` + (email.value.trim() ? `\n\nCorreo: ${email.value.trim()}` : ''));
        const mailTo = `mailto:rodaje360@gmail.com?subject=${subject}&body=${body}`;
        window.location.href = mailTo;
    });

    // WhatsApp Flotante
    const whatsappFloat = document.querySelector('.whatsapp-float');
    if (whatsappFloat) {
        whatsappFloat.addEventListener('click', (e) => {
            e.preventDefault();
            const text = encodeURIComponent('¡Hola! Me gustaría solicitar información sobre los servicios de Agencia Rodaje 360.');
            const phone = '51922787599';
            const url = `https://wa.me/${phone}?text=${text}`;
            window.open(url, '_blank');
        });
    }
});