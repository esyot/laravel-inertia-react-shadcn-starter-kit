declare global {
    interface User {
        id: number;
        name: string;
        email: string;
        roles?: Role[];
        avatar?: string;
    }
    interface UserForm {
        name: string;
        email: string;
        roles?: Role[];
        avatar?: string;
    }
}

export {};
