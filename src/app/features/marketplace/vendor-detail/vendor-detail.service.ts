import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { VendorDetail } from "../models/vendor-detail.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class VendorDetailService {

    private apiUrl = environment.apiUrl + "/vendor-detail";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<VendorDetail[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<VendorDetail[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<VendorDetail> {
        return this.http.get<VendorDetail>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<VendorDetail>): Observable<VendorDetail> {
        return this.http.post<VendorDetail>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<VendorDetail>): Observable<VendorDetail> {
        return this.http.put<VendorDetail>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<VendorDetail>): Observable<VendorDetail> {
        return this.http.patch<VendorDetail>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
