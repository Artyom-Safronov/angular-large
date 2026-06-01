import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { Integrations } from "../models/integrations.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class IntegrationsService {

    private apiUrl = environment.apiUrl + "/integrations";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<Integrations[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<Integrations[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<Integrations> {
        return this.http.get<Integrations>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<Integrations>): Observable<Integrations> {
        return this.http.post<Integrations>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<Integrations>): Observable<Integrations> {
        return this.http.put<Integrations>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<Integrations>): Observable<Integrations> {
        return this.http.patch<Integrations>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
