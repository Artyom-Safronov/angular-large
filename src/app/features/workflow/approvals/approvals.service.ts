import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { Approvals } from "../models/approvals.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class ApprovalsService {

    private apiUrl = environment.apiUrl + "/approvals";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<Approvals[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<Approvals[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<Approvals> {
        return this.http.get<Approvals>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<Approvals>): Observable<Approvals> {
        return this.http.post<Approvals>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<Approvals>): Observable<Approvals> {
        return this.http.put<Approvals>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<Approvals>): Observable<Approvals> {
        return this.http.patch<Approvals>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
