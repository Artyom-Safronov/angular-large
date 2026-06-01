export interface Auth {
    id: string | number;
    createdAt: string;
    updatedAt: string;
}

export interface AuthListResponse {
    data: Auth[];
    total: number;
    page: number;
    limit: number;
}

export interface AuthFilters {
    search?: string;
    page?: number;
    limit?: number;
    sortBy?: string;
    sortOrder?: "asc" | "desc";
}

export interface AuthForm {
    id?: string | number;
}
