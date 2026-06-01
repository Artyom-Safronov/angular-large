import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { CustomerList } from "../models/customer-list.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class CustomerListService {

    private apiUrl = environment.apiUrl + "/customer-list";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<CustomerList[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<CustomerList[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<CustomerList> {
        return this.http.get<CustomerList>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<CustomerList>): Observable<CustomerList> {
        return this.http.post<CustomerList>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<CustomerList>): Observable<CustomerList> {
        return this.http.put<CustomerList>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<CustomerList>): Observable<CustomerList> {
        return this.http.patch<CustomerList>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
