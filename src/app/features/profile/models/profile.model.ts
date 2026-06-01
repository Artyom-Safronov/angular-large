export interface Profile {
    id: string | number;
    createdAt: string;
    updatedAt: string;
}

export interface ProfileListResponse {
    data: Profile[];
    total: number;
    page: number;
    limit: number;
}

export interface ProfileFilters {
    search?: string;
    page?: number;
    limit?: number;
    sortBy?: string;
    sortOrder?: "asc" | "desc";
}

export interface ProfileForm {
    id?: string | number;
}
