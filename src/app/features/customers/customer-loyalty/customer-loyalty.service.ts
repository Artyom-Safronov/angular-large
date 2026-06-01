import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { CustomerLoyalty } from "../models/customer-loyalty.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class CustomerLoyaltyService {

    private apiUrl = environment.apiUrl + "/customer-loyalty";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<CustomerLoyalty[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<CustomerLoyalty[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<CustomerLoyalty> {
        return this.http.get<CustomerLoyalty>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<CustomerLoyalty>): Observable<CustomerLoyalty> {
        return this.http.post<CustomerLoyalty>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<CustomerLoyalty>): Observable<CustomerLoyalty> {
        return this.http.put<CustomerLoyalty>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<CustomerLoyalty>): Observable<CustomerLoyalty> {
        return this.http.patch<CustomerLoyalty>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
