import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { DiscountForm } from "../models/discount-form.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class DiscountFormService {

    private apiUrl = environment.apiUrl + "/discount-form";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<DiscountForm[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<DiscountForm[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<DiscountForm> {
        return this.http.get<DiscountForm>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<DiscountForm>): Observable<DiscountForm> {
        return this.http.post<DiscountForm>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<DiscountForm>): Observable<DiscountForm> {
        return this.http.put<DiscountForm>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<DiscountForm>): Observable<DiscountForm> {
        return this.http.patch<DiscountForm>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
