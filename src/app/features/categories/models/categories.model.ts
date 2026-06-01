export interface Categories {
    id: string | number;
    createdAt: string;
    updatedAt: string;
}

export interface CategoriesListResponse {
    data: Categories[];
    total: number;
    page: number;
    limit: number;
}

export interface CategoriesFilters {
    search?: string;
    page?: number;
    limit?: number;
    sortBy?: string;
    sortOrder?: "asc" | "desc";
}

export interface CategoriesForm {
    id?: string | number;
}
