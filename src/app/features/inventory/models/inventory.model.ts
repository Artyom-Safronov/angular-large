export interface Inventory {
    id: string | number;
    createdAt: string;
    updatedAt: string;
}

export interface InventoryListResponse {
    data: Inventory[];
    total: number;
    page: number;
    limit: number;
}

export interface InventoryFilters {
    search?: string;
    page?: number;
    limit?: number;
    sortBy?: string;
    sortOrder?: "asc" | "desc";
}

export interface InventoryForm {
    id?: string | number;
}
