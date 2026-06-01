import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { CouponList } from "../models/coupon-list.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class CouponListService {

    private apiUrl = environment.apiUrl + "/coupon-list";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<CouponList[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<CouponList[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<CouponList> {
        return this.http.get<CouponList>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<CouponList>): Observable<CouponList> {
        return this.http.post<CouponList>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<CouponList>): Observable<CouponList> {
        return this.http.put<CouponList>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<CouponList>): Observable<CouponList> {
        return this.http.patch<CouponList>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
