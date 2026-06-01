import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { CustomerAddress } from "../models/customer-address.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class CustomerAddressService {

    private apiUrl = environment.apiUrl + "/customer-address";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<CustomerAddress[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<CustomerAddress[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<CustomerAddress> {
        return this.http.get<CustomerAddress>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<CustomerAddress>): Observable<CustomerAddress> {
        return this.http.post<CustomerAddress>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<CustomerAddress>): Observable<CustomerAddress> {
        return this.http.put<CustomerAddress>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<CustomerAddress>): Observable<CustomerAddress> {
        return this.http.patch<CustomerAddress>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
