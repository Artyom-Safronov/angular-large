import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { CustomerForm } from "../models/customer-form.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class CustomerFormService {

    private apiUrl = environment.apiUrl + "/customer-form";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<CustomerForm[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<CustomerForm[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<CustomerForm> {
        return this.http.get<CustomerForm>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<CustomerForm>): Observable<CustomerForm> {
        return this.http.post<CustomerForm>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<CustomerForm>): Observable<CustomerForm> {
        return this.http.put<CustomerForm>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<CustomerForm>): Observable<CustomerForm> {
        return this.http.patch<CustomerForm>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
