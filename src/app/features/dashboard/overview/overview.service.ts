import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { Overview } from "../models/overview.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class OverviewService {

    private apiUrl = environment.apiUrl + "/overview";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<Overview[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<Overview[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<Overview> {
        return this.http.get<Overview>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<Overview>): Observable<Overview> {
        return this.http.post<Overview>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<Overview>): Observable<Overview> {
        return this.http.put<Overview>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<Overview>): Observable<Overview> {
        return this.http.patch<Overview>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
