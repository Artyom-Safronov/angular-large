export interface Roles {
    id: string | number;
    createdAt: string;
    updatedAt: string;
}

export interface RolesListResponse {
    data: Roles[];
    total: number;
    page: number;
    limit: number;
}

export interface RolesFilters {
    search?: string;
    page?: number;
    limit?: number;
    sortBy?: string;
    sortOrder?: "asc" | "desc";
}

export interface RolesForm {
    id?: string | number;
}
