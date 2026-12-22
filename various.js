const body = document.body;

const navbar = document.querySelector('.navbar');

function checkNavbarPosition() {
    const triggerHeight = window.innerHeight * 0.5;

    if (window.scrollY > triggerHeight) {
        navbar.classList.add('navbar-transition-done');
    } else {
        navbar.classList.remove('navbar-transition-done');
    }
}

checkNavbarPosition();

window.addEventListener('scroll', checkNavbarPosition);

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('transition-done');
            return;
        }

        entry.target.classList.remove('transition-done');
    });
});

// Get multiple elements instead of a single one using "querySelectorAll"
const transition_divs = document.querySelectorAll('.transition');
transition_divs.forEach((element) => element.classList.remove('transition-done'));

// Loop over the elements and add each one to the observer
transition_divs.forEach((element) => observer.observe(element));

function discordcopy() {
    // Copy the text inside the text field
    navigator.clipboard.writeText("citruz2");

    // Alert the copied text
    alert("Copied to Clipboard");
}

function emailcopy() {
    // Copy the text inside the text field
    navigator.clipboard.writeText("nckim73@gmail.com");

    // Alert the copied text
    alert("Copied to Clipboard");
}

function openInNewTab(url) {
    window.open(url, '_blank').focus();
}

const link = document.querySelector("#scroll_down");

const flashAnim = link.animate(
    [
        { opacity: 1 },
        { opacity: 0.3 },
        { opacity: 1 }
    ],
    {
        duration: 2000,
        iterations: Infinity
    }
);

const menu = document.querySelector('.hamburger-menu');

function hamburger_menu_on() {
    menu.classList.add('menu-transition-done');
    body.classList.add('hamburger-open');
}

function hamburger_menu_off() {
    menu.classList.remove('menu-transition-done');
    body.classList.remove('hamburger-open');
}