import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { VendorForm } from "../models/vendor-form.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class VendorFormService {

    private apiUrl = environment.apiUrl + "/vendor-form";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<VendorForm[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<VendorForm[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<VendorForm> {
        return this.http.get<VendorForm>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<VendorForm>): Observable<VendorForm> {
        return this.http.post<VendorForm>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<VendorForm>): Observable<VendorForm> {
        return this.http.put<VendorForm>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<VendorForm>): Observable<VendorForm> {
        return this.http.patch<VendorForm>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
