export interface Customers {
    id: string | number;
    createdAt: string;
    updatedAt: string;
}

export interface CustomersListResponse {
    data: Customers[];
    total: number;
    page: number;
    limit: number;
}

export interface CustomersFilters {
    search?: string;
    page?: number;
    limit?: number;
    sortBy?: string;
    sortOrder?: "asc" | "desc";
}

export interface CustomersForm {
    id?: string | number;
}
