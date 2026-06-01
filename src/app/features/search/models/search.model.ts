export interface Search {
    id: string | number;
    createdAt: string;
    updatedAt: string;
}

export interface SearchListResponse {
    data: Search[];
    total: number;
    page: number;
    limit: number;
}

export interface SearchFilters {
    search?: string;
    page?: number;
    limit?: number;
    sortBy?: string;
    sortOrder?: "asc" | "desc";
}

export interface SearchForm {
    id?: string | number;
}
