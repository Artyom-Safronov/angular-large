export interface Workflow {
    id: string | number;
    createdAt: string;
    updatedAt: string;
}

export interface WorkflowListResponse {
    data: Workflow[];
    total: number;
    page: number;
    limit: number;
}

export interface WorkflowFilters {
    search?: string;
    page?: number;
    limit?: number;
    sortBy?: string;
    sortOrder?: "asc" | "desc";
}

export interface WorkflowForm {
    id?: string | number;
}
