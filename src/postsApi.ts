import { Post } from './types.js';

const API_URL = 'https://jsonplaceholder.typicode.com/posts';

// Асинхронна функція для отримання даних
export async function fetchPosts(limit: number = 10): Promise<Post[]> {
    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error(`HTTP помилка! Статус: ${response.status}`);
        }

        const data: Post[] = await response.json();

        return data.slice(0, limit);
        
    } catch (error) {
        console.error("Помилка API:", error);
        throw error;
    }
}