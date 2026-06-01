export interface Promotions {
    id: string | number;
    createdAt: string;
    updatedAt: string;
}

export interface PromotionsListResponse {
    data: Promotions[];
    total: number;
    page: number;
    limit: number;
}

export interface PromotionsFilters {
    search?: string;
    page?: number;
    limit?: number;
    sortBy?: string;
    sortOrder?: "asc" | "desc";
}

export interface PromotionsForm {
    id?: string | number;
}
