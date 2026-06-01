import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { VendorList } from "../models/vendor-list.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class VendorListService {

    private apiUrl = environment.apiUrl + "/vendor-list";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<VendorList[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<VendorList[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<VendorList> {
        return this.http.get<VendorList>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<VendorList>): Observable<VendorList> {
        return this.http.post<VendorList>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<VendorList>): Observable<VendorList> {
        return this.http.put<VendorList>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<VendorList>): Observable<VendorList> {
        return this.http.patch<VendorList>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
