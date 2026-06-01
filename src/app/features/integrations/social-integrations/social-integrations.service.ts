import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { SocialIntegrations } from "../models/social-integrations.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class SocialIntegrationsService {

    private apiUrl = environment.apiUrl + "/social-integrations";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<SocialIntegrations[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<SocialIntegrations[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<SocialIntegrations> {
        return this.http.get<SocialIntegrations>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<SocialIntegrations>): Observable<SocialIntegrations> {
        return this.http.post<SocialIntegrations>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<SocialIntegrations>): Observable<SocialIntegrations> {
        return this.http.put<SocialIntegrations>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<SocialIntegrations>): Observable<SocialIntegrations> {
        return this.http.patch<SocialIntegrations>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
