export interface Media {
    id: string | number;
    createdAt: string;
    updatedAt: string;
}

export interface MediaListResponse {
    data: Media[];
    total: number;
    page: number;
    limit: number;
}

export interface MediaFilters {
    search?: string;
    page?: number;
    limit?: number;
    sortBy?: string;
    sortOrder?: "asc" | "desc";
}

export interface MediaForm {
    id?: string | number;
}
