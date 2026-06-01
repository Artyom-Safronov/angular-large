export interface Orders {
    id: string | number;
    createdAt: string;
    updatedAt: string;
}

export interface OrdersListResponse {
    data: Orders[];
    total: number;
    page: number;
    limit: number;
}

export interface OrdersFilters {
    search?: string;
    page?: number;
    limit?: number;
    sortBy?: string;
    sortOrder?: "asc" | "desc";
}

export interface OrdersForm {
    id?: string | number;
}
