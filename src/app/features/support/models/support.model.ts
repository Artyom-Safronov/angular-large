export interface Support {
    id: string | number;
    createdAt: string;
    updatedAt: string;
}

export interface SupportListResponse {
    data: Support[];
    total: number;
    page: number;
    limit: number;
}

export interface SupportFilters {
    search?: string;
    page?: number;
    limit?: number;
    sortBy?: string;
    sortOrder?: "asc" | "desc";
}

export interface SupportForm {
    id?: string | number;
}
