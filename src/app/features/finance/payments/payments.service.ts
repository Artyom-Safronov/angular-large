import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { Payments } from "../models/payments.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class PaymentsService {

    private apiUrl = environment.apiUrl + "/payments";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<Payments[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<Payments[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<Payments> {
        return this.http.get<Payments>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<Payments>): Observable<Payments> {
        return this.http.post<Payments>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<Payments>): Observable<Payments> {
        return this.http.put<Payments>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<Payments>): Observable<Payments> {
        return this.http.patch<Payments>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
