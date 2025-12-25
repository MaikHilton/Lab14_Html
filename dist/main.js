import "./responsive.js";
import { loadBlogPosts } from "./loadLogic.js";
import { initValidation } from "./validation.js"; // Імпортуємо валідацію
document.addEventListener("DOMContentLoaded", () => {
    console.log("Блог адаптовано під пристрої. TypeScript працює.");
    console.log("Доступність та валідація активовані.");
    void loadBlogPosts();
    initValidation();
});
//# sourceMappingURL=main.js.map