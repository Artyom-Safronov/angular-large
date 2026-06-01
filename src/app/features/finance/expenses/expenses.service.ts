import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { Expenses } from "../models/expenses.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class ExpensesService {

    private apiUrl = environment.apiUrl + "/expenses";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<Expenses[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<Expenses[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<Expenses> {
        return this.http.get<Expenses>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<Expenses>): Observable<Expenses> {
        return this.http.post<Expenses>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<Expenses>): Observable<Expenses> {
        return this.http.put<Expenses>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<Expenses>): Observable<Expenses> {
        return this.http.patch<Expenses>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
