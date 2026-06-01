import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { PriceRules } from "../models/price-rules.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class PriceRulesService {

    private apiUrl = environment.apiUrl + "/price-rules";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<PriceRules[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<PriceRules[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<PriceRules> {
        return this.http.get<PriceRules>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<PriceRules>): Observable<PriceRules> {
        return this.http.post<PriceRules>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<PriceRules>): Observable<PriceRules> {
        return this.http.put<PriceRules>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<PriceRules>): Observable<PriceRules> {
        return this.http.patch<PriceRules>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
