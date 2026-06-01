import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { CouponForm } from "../models/coupon-form.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class CouponFormService {

    private apiUrl = environment.apiUrl + "/coupon-form";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<CouponForm[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<CouponForm[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<CouponForm> {
        return this.http.get<CouponForm>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<CouponForm>): Observable<CouponForm> {
        return this.http.post<CouponForm>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<CouponForm>): Observable<CouponForm> {
        return this.http.put<CouponForm>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<CouponForm>): Observable<CouponForm> {
        return this.http.patch<CouponForm>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
