// Структура поста
export interface Post {
    userId: number;
    id: number;
    title: string;
    body: string;
}

// Типи для стану програми
export type AppStatus = 'idle' | 'loading' | 'success' | 'error';