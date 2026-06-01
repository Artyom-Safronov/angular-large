import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { CustomerGroups } from "../models/customer-groups.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class CustomerGroupsService {

    private apiUrl = environment.apiUrl + "/customer-groups";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<CustomerGroups[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<CustomerGroups[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<CustomerGroups> {
        return this.http.get<CustomerGroups>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<CustomerGroups>): Observable<CustomerGroups> {
        return this.http.post<CustomerGroups>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<CustomerGroups>): Observable<CustomerGroups> {
        return this.http.put<CustomerGroups>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<CustomerGroups>): Observable<CustomerGroups> {
        return this.http.patch<CustomerGroups>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
