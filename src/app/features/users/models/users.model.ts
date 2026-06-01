export interface Users {
    id: string | number;
    createdAt: string;
    updatedAt: string;
}

export interface UsersListResponse {
    data: Users[];
    total: number;
    page: number;
    limit: number;
}

export interface UsersFilters {
    search?: string;
    page?: number;
    limit?: number;
    sortBy?: string;
    sortOrder?: "asc" | "desc";
}

export interface UsersForm {
    id?: string | number;
}
