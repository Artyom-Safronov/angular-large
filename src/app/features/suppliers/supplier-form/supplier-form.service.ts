import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { SupplierForm } from "../models/supplier-form.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class SupplierFormService {

    private apiUrl = environment.apiUrl + "/supplier-form";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<SupplierForm[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<SupplierForm[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<SupplierForm> {
        return this.http.get<SupplierForm>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<SupplierForm>): Observable<SupplierForm> {
        return this.http.post<SupplierForm>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<SupplierForm>): Observable<SupplierForm> {
        return this.http.put<SupplierForm>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<SupplierForm>): Observable<SupplierForm> {
        return this.http.patch<SupplierForm>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
