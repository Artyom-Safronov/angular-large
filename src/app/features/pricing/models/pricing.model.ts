export interface Pricing {
    id: string | number;
    createdAt: string;
    updatedAt: string;
}

export interface PricingListResponse {
    data: Pricing[];
    total: number;
    page: number;
    limit: number;
}

export interface PricingFilters {
    search?: string;
    page?: number;
    limit?: number;
    sortBy?: string;
    sortOrder?: "asc" | "desc";
}

export interface PricingForm {
    id?: string | number;
}
