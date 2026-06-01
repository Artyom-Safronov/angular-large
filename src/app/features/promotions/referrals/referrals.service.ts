import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { Referrals } from "../models/referrals.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class ReferralsService {

    private apiUrl = environment.apiUrl + "/referrals";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<Referrals[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<Referrals[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<Referrals> {
        return this.http.get<Referrals>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<Referrals>): Observable<Referrals> {
        return this.http.post<Referrals>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<Referrals>): Observable<Referrals> {
        return this.http.put<Referrals>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<Referrals>): Observable<Referrals> {
        return this.http.patch<Referrals>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
