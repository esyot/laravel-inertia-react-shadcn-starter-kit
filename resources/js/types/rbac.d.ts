declare global {
    interface Role {
        id: number;
        name: string;
        permissions: Permission[];
    }

    interface Permission {
        id: number;
        name: string;
    }
    interface UserRole {
        id: number;
        user: User;
        roles: Role[];
    }
}

export {};
