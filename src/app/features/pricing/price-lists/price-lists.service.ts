import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { PriceLists } from "../models/price-lists.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class PriceListsService {

    private apiUrl = environment.apiUrl + "/price-lists";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<PriceLists[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<PriceLists[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<PriceLists> {
        return this.http.get<PriceLists>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<PriceLists>): Observable<PriceLists> {
        return this.http.post<PriceLists>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<PriceLists>): Observable<PriceLists> {
        return this.http.put<PriceLists>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<PriceLists>): Observable<PriceLists> {
        return this.http.patch<PriceLists>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
