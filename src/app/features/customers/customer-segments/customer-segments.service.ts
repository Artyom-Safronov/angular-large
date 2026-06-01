import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { CustomerSegments } from "../models/customer-segments.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class CustomerSegmentsService {

    private apiUrl = environment.apiUrl + "/customer-segments";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<CustomerSegments[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<CustomerSegments[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<CustomerSegments> {
        return this.http.get<CustomerSegments>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<CustomerSegments>): Observable<CustomerSegments> {
        return this.http.post<CustomerSegments>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<CustomerSegments>): Observable<CustomerSegments> {
        return this.http.put<CustomerSegments>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<CustomerSegments>): Observable<CustomerSegments> {
        return this.http.patch<CustomerSegments>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
