import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { InvoiceForm } from "../models/invoice-form.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class InvoiceFormService {

    private apiUrl = environment.apiUrl + "/invoice-form";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<InvoiceForm[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<InvoiceForm[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<InvoiceForm> {
        return this.http.get<InvoiceForm>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<InvoiceForm>): Observable<InvoiceForm> {
        return this.http.post<InvoiceForm>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<InvoiceForm>): Observable<InvoiceForm> {
        return this.http.put<InvoiceForm>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<InvoiceForm>): Observable<InvoiceForm> {
        return this.http.patch<InvoiceForm>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
