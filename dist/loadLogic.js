import { fetchPosts } from './postsApi.js';
// Елементи DOM з типізацією
const postsContainer = document.getElementById('blog-posts');
const reloadBtn = document.getElementById('reload-posts');
const statusText = document.getElementById('status-text');
// Функція для відображення статусу (UX)
function updateStatus(status, message) {
    switch (status) {
        case 'loading':
            statusText.textContent = '⏳ Завантаження даних...';
            statusText.style.color = '#fbbf24'; // Yellow
            reloadBtn.disabled = true;
            break;
        case 'success':
            statusText.textContent = `✅ Успішно завантажено!`;
            statusText.style.color = '#10b981'; // Green
            reloadBtn.disabled = false;
            break;
        case 'error':
            statusText.textContent = `❌ Помилка: ${message}`;
            statusText.style.color = '#ef4444'; // Red
            reloadBtn.disabled = false;
            break;
        case 'idle':
            statusText.textContent = 'Очікування...';
            reloadBtn.disabled = false;
            break;
    }
}
// Функція рендерингу однієї картки 
function createPostCard(post) {
    const article = document.createElement('article');
    article.className = 'post'; // Клас з CSS
    // Додавання випадкового автора та дату (для вигляду)
    const randomDate = new Date().toLocaleDateString('uk-UA');
    const authorName = `User #${post.userId}`;
    article.innerHTML = `
        <h2>${post.title}</h2>
        <p class="meta">
            Автор: <b>${authorName}</b> | Дата: ${randomDate}
        </p>
        <p class="post-body">${post.body}</p>
    `;
    return article;
}
// Головна асинхронна функція 
export async function loadBlogPosts() {
    updateStatus('loading');
    postsContainer.innerHTML = '';
    try {
        // async/await
        const posts = await fetchPosts(6); // Завантаження 6 постів
        // Рендер кожного поста
        posts.forEach(post => {
            const card = createPostCard(post);
            postsContainer.appendChild(card);
        });
        updateStatus('success');
    }
    catch (error) {
        updateStatus('error', error.message);
    }
}
reloadBtn.addEventListener('click', () => {
    loadBlogPosts();
});
//# sourceMappingURL=loadLogic.js.map