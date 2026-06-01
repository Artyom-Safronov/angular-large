export interface Marketplace {
    id: string | number;
    createdAt: string;
    updatedAt: string;
}

export interface MarketplaceListResponse {
    data: Marketplace[];
    total: number;
    page: number;
    limit: number;
}

export interface MarketplaceFilters {
    search?: string;
    page?: number;
    limit?: number;
    sortBy?: string;
    sortOrder?: "asc" | "desc";
}

export interface MarketplaceForm {
    id?: string | number;
}
