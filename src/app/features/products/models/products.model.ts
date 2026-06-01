export interface Products {
    id: string | number;
    createdAt: string;
    updatedAt: string;
}

export interface ProductsListResponse {
    data: Products[];
    total: number;
    page: number;
    limit: number;
}

export interface ProductsFilters {
    search?: string;
    page?: number;
    limit?: number;
    sortBy?: string;
    sortOrder?: "asc" | "desc";
}

export interface ProductsForm {
    id?: string | number;
}
