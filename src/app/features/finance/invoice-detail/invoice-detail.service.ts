import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { InvoiceDetail } from "../models/invoice-detail.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class InvoiceDetailService {

    private apiUrl = environment.apiUrl + "/invoice-detail";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<InvoiceDetail[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<InvoiceDetail[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<InvoiceDetail> {
        return this.http.get<InvoiceDetail>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<InvoiceDetail>): Observable<InvoiceDetail> {
        return this.http.post<InvoiceDetail>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<InvoiceDetail>): Observable<InvoiceDetail> {
        return this.http.put<InvoiceDetail>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<InvoiceDetail>): Observable<InvoiceDetail> {
        return this.http.patch<InvoiceDetail>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
