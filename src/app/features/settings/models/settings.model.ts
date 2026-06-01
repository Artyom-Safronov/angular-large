export interface Settings {
    id: string | number;
    createdAt: string;
    updatedAt: string;
}

export interface SettingsListResponse {
    data: Settings[];
    total: number;
    page: number;
    limit: number;
}

export interface SettingsFilters {
    search?: string;
    page?: number;
    limit?: number;
    sortBy?: string;
    sortOrder?: "asc" | "desc";
}

export interface SettingsForm {
    id?: string | number;
}
