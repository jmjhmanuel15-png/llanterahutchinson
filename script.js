const menuToggle = document.querySelector(".menu-toggle");
const navMenu = document.querySelector(".nav-menu");

// Función para alternar el menú
const toggleMenu = (state) => {
    const isOpen = typeof state === "boolean" ? state : !navMenu.classList.contains("active");
    
    navMenu.classList.toggle("active", isOpen);
    menuToggle.setAttribute("aria-expanded", isOpen);
};

// Abrir/cerrar menú al hacer clic en el botón
menuToggle.addEventListener("click", (e) => {
    e.stopPropagation(); // Evita que el evento suba al document inmediatamente
    toggleMenu();
});

// Cerrar menú al hacer clic fuera o presionar Escape
document.addEventListener("click", (e) => {
    if (navMenu.classList.contains("active") && !navMenu.contains(e.target)) {
        toggleMenu(false);
    }
});

document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") toggleMenu(false);
});