declare global {
    interface PaginatedData {
        [data: unknown]: unknown;
        current_page: number;
        last_page: number;
        total: number;
    }
}

export {};
