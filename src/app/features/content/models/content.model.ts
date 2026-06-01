export interface Content {
    id: string | number;
    createdAt: string;
    updatedAt: string;
}

export interface ContentListResponse {
    data: Content[];
    total: number;
    page: number;
    limit: number;
}

export interface ContentFilters {
    search?: string;
    page?: number;
    limit?: number;
    sortBy?: string;
    sortOrder?: "asc" | "desc";
}

export interface ContentForm {
    id?: string | number;
}
