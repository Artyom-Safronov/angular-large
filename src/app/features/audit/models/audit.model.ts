export interface Audit {
    id: string | number;
    createdAt: string;
    updatedAt: string;
}

export interface AuditListResponse {
    data: Audit[];
    total: number;
    page: number;
    limit: number;
}

export interface AuditFilters {
    search?: string;
    page?: number;
    limit?: number;
    sortBy?: string;
    sortOrder?: "asc" | "desc";
}

export interface AuditForm {
    id?: string | number;
}
