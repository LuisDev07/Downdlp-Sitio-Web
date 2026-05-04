const hamburger = document.getElementById('hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

// Manejar el clic en el botón de hamburguesa
hamburger.addEventListener('click', () => {
    // Alternar clase active en hamburguesa y menú
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
    
    // Bloquear/desbloquear el scroll del body cuando el menú está abierto/cerrado
    if (navMenu.classList.contains('active')) {
        // Bloquear scroll en ambos (html y body) para asegurar
        document.documentElement.style.overflow = 'hidden';
        document.body.style.overflow = 'hidden';
    } else {
        // Desbloquear scroll
        document.documentElement.style.overflow = '';
        document.body.style.overflow = '';
        // Mantener el hidden horizontal
        document.body.style.overflowX = 'hidden';
        document.documentElement.style.overflowX = 'hidden';
    }
});

// Cerrar el menú cuando se hace clic en un enlace de navegación
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
        // Desbloquear scroll
        document.documentElement.style.overflow = '';
        document.body.style.overflow = '';
        document.body.style.overflowX = 'hidden';
        document.documentElement.style.overflowX = 'hidden';
    });
});

// Evitar que aparezca el # en la URL al hacer clic en cualquier enlace interno
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const targetId = this.getAttribute('href');
        if (targetId !== '#' && targetId !== '') {
            e.preventDefault();
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                // Cerrar menú si está abierto antes de hacer scroll
                if (navMenu.classList.contains('active')) {
                    hamburger.classList.remove('active');
                    navMenu.classList.remove('active');
                    // Desbloquear scroll
                    document.documentElement.style.overflow = '';
                    document.body.style.overflow = '';
                    document.body.style.overflowX = 'hidden';
                    document.documentElement.style.overflowX = 'hidden';
                }
                targetElement.scrollIntoView({ behavior: 'smooth' });
            }
        }
    });
});

// Actualizar el enlace activo al hacer scroll
window.addEventListener('scroll', () => {
    let current = '';
    const sections = document.querySelectorAll('section');
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (window.scrollY >= (sectionTop - 150)) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        const href = link.getAttribute('href');
        if (href && href.includes(current) && current !== '') {
            link.classList.add('active');
        }
    });
});

// Lógica para el botón "Volver Arriba"
const scrollTopBtn = document.getElementById('scrollTopBtn');
if (scrollTopBtn) {
    window.addEventListener('scroll', () => {
        if (window.scrollY > 400) {
            scrollTopBtn.classList.add('show');
        } else {
            scrollTopBtn.classList.remove('show');
        }
    });

    scrollTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}
//efecto maquina escribir 
function createTypeEffect(element, texts, speed = 60, deleteSpeed = 40, delay = 1500) {
    let i = 0;
    let j = 0;
    let isDeleting = false;

    function type() {
        const current = texts[i];

        if (isDeleting) {
            j--;
        } else {
            j++;
        }

        element.textContent = current.substring(0, j);

        if (!isDeleting && j === current.length) {
            isDeleting = true;
            setTimeout(type, delay);
            return;
        }

        if (isDeleting && j === 0) {
            isDeleting = false;
            i = (i + 1) % texts.length;
        }

        setTimeout(type, isDeleting ? deleteSpeed : speed);
    }

    type();
}
createTypeEffect(
    document.getElementById("typed-text"),
    ["En alta resolucion", "Con un solo click"]
);


//logica para dar color al header al hacer scroll haci abajo 
window.addEventListener("scroll", function () {
    const navbar = document.querySelector(".navbar");

    if (window.scrollY > 50) {
        navbar.classList.add("scrolled");
    } else {
        navbar.classList.remove("scrolled");
    }
});