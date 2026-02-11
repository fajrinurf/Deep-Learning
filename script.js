const toggleSwitch = document.querySelector('.theme-switch input[type="checkbox"]');
const currentTheme = localStorage.getItem('theme');

if (currentTheme) {
    document.documentElement.setAttribute('data-theme', currentTheme);

    if (currentTheme === 'dark') {
        toggleSwitch.checked = true;
    }
}

function switchTheme(e) {
    if (e.target.checked) {
        document.documentElement.setAttribute('data-theme', 'dark');
        localStorage.setItem('theme', 'dark');
    } else {
        document.documentElement.setAttribute('data-theme', 'light');
        localStorage.setItem('theme', 'light');
    }
}

toggleSwitch.addEventListener('change', switchTheme);

// Scroll Animations
const observerOptions = {
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in-up');
            entry.target.classList.remove('hidden');
            observer.unobserve(entry.target); // Only animate once
            entry.target.addEventListener('animationend', () => {
                entry.target.classList.remove('fade-in-up');
            }, { once: true });
        }
    });
}, observerOptions);

const hiddenElements = document.querySelectorAll('.jumbotron img, .jumbotron h1, .jumbotron p, #aboutproject .row, #projects .card, #contact form');
hiddenElements.forEach((el) => {
    el.classList.add('hidden');
    observer.observe(el);
});

// Back to Top Button
const mybutton = document.getElementById("btn-back-to-top");

window.onscroll = function () {
  scrollFunction();
};

function scrollFunction() {
  if (
    document.body.scrollTop > 20 ||
    document.documentElement.scrollTop > 20
  ) {
    mybutton.style.display = "block";
  } else {
    mybutton.style.display = "none";
  }
}

mybutton.addEventListener("click", backToTop);

function backToTop() {
  document.body.scrollTop = 0;
  document.documentElement.scrollTop = 0;
}

// Contact Form
const scriptURL = '#'; // Mock URL
const form = document.forms['contact-form'];
const btnSend = document.querySelector('.btn-send');
const btnLoading = document.querySelector('.btn-loading');
const myAlert = document.querySelector('.my-alert');
const btnCloseAlert = document.querySelector('.btn-close-alert');

if (form) {
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        // Show loading
        btnLoading.classList.remove('d-none');
        btnSend.classList.add('d-none');

        // Simulate network request
        setTimeout(() => {
            // Success
            btnLoading.classList.add('d-none');
            btnSend.classList.remove('d-none');
            myAlert.classList.remove('d-none');
            form.reset();
            console.log('Success!', 'Form submitted');
        }, 2000);
    });
}

if (btnCloseAlert) {
    btnCloseAlert.addEventListener('click', () => {
        myAlert.classList.add('d-none');
    });
}

// Navbar Collapse on Mobile
const navLinks = document.querySelectorAll('.nav-link');
const navbarCollapse = document.querySelector('.navbar-collapse');

if (navbarCollapse) {
    navLinks.forEach((link) => {
        link.addEventListener('click', () => {
            if (navbarCollapse.classList.contains('show')) {
                const bsCollapse = bootstrap.Collapse.getInstance(navbarCollapse) || new bootstrap.Collapse(navbarCollapse, {toggle: false});
                bsCollapse.hide();
            }
        });
    });
}
