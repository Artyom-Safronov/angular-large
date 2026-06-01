import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { Vouchers } from "../models/vouchers.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class VouchersService {

    private apiUrl = environment.apiUrl + "/vouchers";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<Vouchers[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<Vouchers[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<Vouchers> {
        return this.http.get<Vouchers>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<Vouchers>): Observable<Vouchers> {
        return this.http.post<Vouchers>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<Vouchers>): Observable<Vouchers> {
        return this.http.put<Vouchers>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<Vouchers>): Observable<Vouchers> {
        return this.http.patch<Vouchers>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
