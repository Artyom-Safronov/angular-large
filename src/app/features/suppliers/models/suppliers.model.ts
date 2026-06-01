export interface Suppliers {
    id: string | number;
    createdAt: string;
    updatedAt: string;
}

export interface SuppliersListResponse {
    data: Suppliers[];
    total: number;
    page: number;
    limit: number;
}

export interface SuppliersFilters {
    search?: string;
    page?: number;
    limit?: number;
    sortBy?: string;
    sortOrder?: "asc" | "desc";
}

export interface SuppliersForm {
    id?: string | number;
}
