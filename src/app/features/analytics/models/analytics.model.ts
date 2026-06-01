export interface Analytics {
    id: string | number;
    createdAt: string;
    updatedAt: string;
}

export interface AnalyticsListResponse {
    data: Analytics[];
    total: number;
    page: number;
    limit: number;
}

export interface AnalyticsFilters {
    search?: string;
    page?: number;
    limit?: number;
    sortBy?: string;
    sortOrder?: "asc" | "desc";
}

export interface AnalyticsForm {
    id?: string | number;
}
