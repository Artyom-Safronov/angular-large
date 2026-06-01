import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { CustomerDetail } from "../models/customer-detail.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class CustomerDetailService {

    private apiUrl = environment.apiUrl + "/customer-detail";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<CustomerDetail[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<CustomerDetail[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<CustomerDetail> {
        return this.http.get<CustomerDetail>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<CustomerDetail>): Observable<CustomerDetail> {
        return this.http.post<CustomerDetail>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<CustomerDetail>): Observable<CustomerDetail> {
        return this.http.put<CustomerDetail>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<CustomerDetail>): Observable<CustomerDetail> {
        return this.http.patch<CustomerDetail>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
