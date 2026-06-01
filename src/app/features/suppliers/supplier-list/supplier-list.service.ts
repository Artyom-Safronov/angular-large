import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { SupplierList } from "../models/supplier-list.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class SupplierListService {

    private apiUrl = environment.apiUrl + "/supplier-list";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<SupplierList[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<SupplierList[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<SupplierList> {
        return this.http.get<SupplierList>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<SupplierList>): Observable<SupplierList> {
        return this.http.post<SupplierList>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<SupplierList>): Observable<SupplierList> {
        return this.http.put<SupplierList>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<SupplierList>): Observable<SupplierList> {
        return this.http.patch<SupplierList>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
