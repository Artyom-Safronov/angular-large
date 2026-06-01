export interface Reports {
    id: string | number;
    createdAt: string;
    updatedAt: string;
}

export interface ReportsListResponse {
    data: Reports[];
    total: number;
    page: number;
    limit: number;
}

export interface ReportsFilters {
    search?: string;
    page?: number;
    limit?: number;
    sortBy?: string;
    sortOrder?: "asc" | "desc";
}

export interface ReportsForm {
    id?: string | number;
}
