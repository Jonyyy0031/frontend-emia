const API_URL = import.meta.env?.VITE_API_URL;

export const API_CONFIG = {
    BASE_URL: API_URL,
    ENDPOINTS: {
        TASKS: '/api/tasks',
    },
    HEADERS: {
        'Content-Type': 'application/json',
    },
};
