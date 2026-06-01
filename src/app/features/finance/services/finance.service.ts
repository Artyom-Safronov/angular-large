import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { Finance } from "../models/finance.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class FinanceService {

    private apiUrl = environment.apiUrl + "/finance";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<Finance[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<Finance[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<Finance> {
        return this.http.get<Finance>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<Finance>): Observable<Finance> {
        return this.http.post<Finance>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<Finance>): Observable<Finance> {
        return this.http.put<Finance>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<Finance>): Observable<Finance> {
        return this.http.patch<Finance>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
