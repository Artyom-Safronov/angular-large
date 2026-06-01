export interface Onboarding {
    id: string | number;
    createdAt: string;
    updatedAt: string;
}

export interface OnboardingListResponse {
    data: Onboarding[];
    total: number;
    page: number;
    limit: number;
}

export interface OnboardingFilters {
    search?: string;
    page?: number;
    limit?: number;
    sortBy?: string;
    sortOrder?: "asc" | "desc";
}

export interface OnboardingForm {
    id?: string | number;
}
