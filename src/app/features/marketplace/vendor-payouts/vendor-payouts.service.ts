import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { VendorPayouts } from "../models/vendor-payouts.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class VendorPayoutsService {

    private apiUrl = environment.apiUrl + "/vendor-payouts";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<VendorPayouts[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<VendorPayouts[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<VendorPayouts> {
        return this.http.get<VendorPayouts>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<VendorPayouts>): Observable<VendorPayouts> {
        return this.http.post<VendorPayouts>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<VendorPayouts>): Observable<VendorPayouts> {
        return this.http.put<VendorPayouts>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<VendorPayouts>): Observable<VendorPayouts> {
        return this.http.patch<VendorPayouts>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
