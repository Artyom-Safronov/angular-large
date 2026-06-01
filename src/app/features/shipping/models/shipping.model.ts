export interface Shipping {
    id: string | number;
    createdAt: string;
    updatedAt: string;
}

export interface ShippingListResponse {
    data: Shipping[];
    total: number;
    page: number;
    limit: number;
}

export interface ShippingFilters {
    search?: string;
    page?: number;
    limit?: number;
    sortBy?: string;
    sortOrder?: "asc" | "desc";
}

export interface ShippingForm {
    id?: string | number;
}
