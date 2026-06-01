import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { Pricing } from "../models/pricing.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class PricingService {

    private apiUrl = environment.apiUrl + "/pricing";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<Pricing[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<Pricing[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<Pricing> {
        return this.http.get<Pricing>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<Pricing>): Observable<Pricing> {
        return this.http.post<Pricing>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<Pricing>): Observable<Pricing> {
        return this.http.put<Pricing>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<Pricing>): Observable<Pricing> {
        return this.http.patch<Pricing>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
