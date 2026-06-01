export interface Integrations {
    id: string | number;
    createdAt: string;
    updatedAt: string;
}

export interface IntegrationsListResponse {
    data: Integrations[];
    total: number;
    page: number;
    limit: number;
}

export interface IntegrationsFilters {
    search?: string;
    page?: number;
    limit?: number;
    sortBy?: string;
    sortOrder?: "asc" | "desc";
}

export interface IntegrationsForm {
    id?: string | number;
}
