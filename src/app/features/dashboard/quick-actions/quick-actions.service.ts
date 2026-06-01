import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { QuickActions } from "../models/quick-actions.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class QuickActionsService {

    private apiUrl = environment.apiUrl + "/quick-actions";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<QuickActions[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<QuickActions[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<QuickActions> {
        return this.http.get<QuickActions>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<QuickActions>): Observable<QuickActions> {
        return this.http.post<QuickActions>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<QuickActions>): Observable<QuickActions> {
        return this.http.put<QuickActions>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<QuickActions>): Observable<QuickActions> {
        return this.http.patch<QuickActions>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
