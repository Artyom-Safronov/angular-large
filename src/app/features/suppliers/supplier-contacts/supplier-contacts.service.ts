import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { SupplierContacts } from "../models/supplier-contacts.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class SupplierContactsService {

    private apiUrl = environment.apiUrl + "/supplier-contacts";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<SupplierContacts[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<SupplierContacts[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<SupplierContacts> {
        return this.http.get<SupplierContacts>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<SupplierContacts>): Observable<SupplierContacts> {
        return this.http.post<SupplierContacts>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<SupplierContacts>): Observable<SupplierContacts> {
        return this.http.put<SupplierContacts>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<SupplierContacts>): Observable<SupplierContacts> {
        return this.http.patch<SupplierContacts>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
