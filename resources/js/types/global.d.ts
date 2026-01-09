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
        search?: string;
    }

    type PaginatedData = {
        current_page: number;
        data: [] | null;
        first_page_url: string;
        from: number;
        last_page: number;
        last_page_url: string;
        links: Array<{ url?: string; label: string; active: boolean }>;
        next_page_url: string | null;
        path: string;
        per_page: number;
        prev_page_url: string | null;
        to: number;
        total: number;
    };
}

export {};
