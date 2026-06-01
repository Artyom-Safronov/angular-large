import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { TwoFactor } from "../models/two-factor.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class TwoFactorService {

    private apiUrl = environment.apiUrl + "/two-factor";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<TwoFactor[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<TwoFactor[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<TwoFactor> {
        return this.http.get<TwoFactor>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<TwoFactor>): Observable<TwoFactor> {
        return this.http.post<TwoFactor>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<TwoFactor>): Observable<TwoFactor> {
        return this.http.put<TwoFactor>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<TwoFactor>): Observable<TwoFactor> {
        return this.http.patch<TwoFactor>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
