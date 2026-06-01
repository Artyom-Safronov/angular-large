export interface Finance {
    id: string | number;
    createdAt: string;
    updatedAt: string;
}

export interface FinanceListResponse {
    data: Finance[];
    total: number;
    page: number;
    limit: number;
}

export interface FinanceFilters {
    search?: string;
    page?: number;
    limit?: number;
    sortBy?: string;
    sortOrder?: "asc" | "desc";
}

export interface FinanceForm {
    id?: string | number;
}
