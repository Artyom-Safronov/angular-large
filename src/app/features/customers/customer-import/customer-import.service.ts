import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { CustomerImport } from "../models/customer-import.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class CustomerImportService {

    private apiUrl = environment.apiUrl + "/customer-import";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<CustomerImport[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<CustomerImport[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<CustomerImport> {
        return this.http.get<CustomerImport>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<CustomerImport>): Observable<CustomerImport> {
        return this.http.post<CustomerImport>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<CustomerImport>): Observable<CustomerImport> {
        return this.http.put<CustomerImport>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<CustomerImport>): Observable<CustomerImport> {
        return this.http.patch<CustomerImport>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
