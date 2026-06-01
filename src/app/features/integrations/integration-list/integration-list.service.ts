import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { IntegrationList } from "../models/integration-list.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class IntegrationListService {

    private apiUrl = environment.apiUrl + "/integration-list";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<IntegrationList[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<IntegrationList[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<IntegrationList> {
        return this.http.get<IntegrationList>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<IntegrationList>): Observable<IntegrationList> {
        return this.http.post<IntegrationList>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<IntegrationList>): Observable<IntegrationList> {
        return this.http.put<IntegrationList>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<IntegrationList>): Observable<IntegrationList> {
        return this.http.patch<IntegrationList>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
