export interface Dashboard {
    id: string | number;
    createdAt: string;
    updatedAt: string;
}

export interface DashboardListResponse {
    data: Dashboard[];
    total: number;
    page: number;
    limit: number;
}

export interface DashboardFilters {
    search?: string;
    page?: number;
    limit?: number;
    sortBy?: string;
    sortOrder?: "asc" | "desc";
}

export interface DashboardForm {
    id?: string | number;
}
