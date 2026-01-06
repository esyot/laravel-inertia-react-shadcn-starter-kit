declare global {
    interface PaginatedData {
        [data: unknown]: unknown;
        current_page: number;
        last_page: number;
        total: number;
    }

    interface SharedPageProps {
        [key: string]: unknown;
        name: string;
        success?: string | null;
        errors: Record<string, string[]>;
        auth: {
            user: {
                id: number;
                name: string;
                email: string;
            } | null;
        };
        sidebarOpen: boolean;
    }
}

export {};
