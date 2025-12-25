import { BREAKPOINTS } from "./breakpoints.js";
const sidebar = document.getElementById("sidebar");
const menuButton = document.getElementById("menuButton");
const mainTitle = document.querySelector("header h1");
if (!sidebar || !menuButton) {
    console.warn("Елементи адаптивності не знайдено.");
}
else {
    const mqlMobile = window.matchMedia(BREAKPOINTS.mobile);
    const mqlTablet = window.matchMedia(BREAKPOINTS.tablet);
    const mqlDesktop = window.matchMedia(BREAKPOINTS.desktop);
    // Зміна тексту заголовка залежно від розміру
    function applyResponsiveLayout() {
        if (mqlDesktop.matches) {
            sidebar?.classList.remove("hidden");
            menuButton?.classList.add("hidden");
            if (mainTitle)
                mainTitle.textContent = "Мій персональний ІТ Блог"; // Довгий заголовок
        }
        else if (mqlTablet.matches) {
            sidebar?.classList.remove("hidden");
            menuButton?.classList.add("hidden");
            if (mainTitle)
                mainTitle.textContent = "Мій ІТ Блог";
        }
        else if (mqlMobile.matches) {
            sidebar?.classList.add("hidden");
            menuButton?.classList.remove("hidden");
            if (mainTitle)
                mainTitle.textContent = "IT Blog"; // Короткий заголовок для мобільних пристроїв
        }
    }
    //Обробник події "click" для випливаючого меню
    menuButton.addEventListener("click", () => {
        // Перемикання видимості панелі
        sidebar.classList.toggle("hidden");
        // Для зручності зміна тексту самої кнопки
        if (sidebar.classList.contains("hidden")) {
            menuButton.textContent = "☰ Меню";
        }
        else {
            menuButton.textContent = "✕ Закрити";
        }
    });
    applyResponsiveLayout();
    mqlMobile.addEventListener("change", () => applyResponsiveLayout());
    mqlTablet.addEventListener("change", () => applyResponsiveLayout());
    mqlDesktop.addEventListener("change", () => applyResponsiveLayout());
}
//# sourceMappingURL=responsive.js.map