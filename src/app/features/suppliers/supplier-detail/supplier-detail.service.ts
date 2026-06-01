import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { SupplierDetail } from "../models/supplier-detail.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class SupplierDetailService {

    private apiUrl = environment.apiUrl + "/supplier-detail";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<SupplierDetail[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<SupplierDetail[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<SupplierDetail> {
        return this.http.get<SupplierDetail>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<SupplierDetail>): Observable<SupplierDetail> {
        return this.http.post<SupplierDetail>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<SupplierDetail>): Observable<SupplierDetail> {
        return this.http.put<SupplierDetail>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<SupplierDetail>): Observable<SupplierDetail> {
        return this.http.patch<SupplierDetail>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
