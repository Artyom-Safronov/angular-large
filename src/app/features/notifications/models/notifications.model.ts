export interface Notifications {
    id: string | number;
    createdAt: string;
    updatedAt: string;
}

export interface NotificationsListResponse {
    data: Notifications[];
    total: number;
    page: number;
    limit: number;
}

export interface NotificationsFilters {
    search?: string;
    page?: number;
    limit?: number;
    sortBy?: string;
    sortOrder?: "asc" | "desc";
}

export interface NotificationsForm {
    id?: string | number;
}
