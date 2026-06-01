import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { TaxRates } from "../models/tax-rates.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class TaxRatesService {

    private apiUrl = environment.apiUrl + "/tax-rates";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<TaxRates[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<TaxRates[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<TaxRates> {
        return this.http.get<TaxRates>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<TaxRates>): Observable<TaxRates> {
        return this.http.post<TaxRates>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<TaxRates>): Observable<TaxRates> {
        return this.http.put<TaxRates>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<TaxRates>): Observable<TaxRates> {
        return this.http.patch<TaxRates>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
