import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { Marketplace } from "../models/marketplace.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class MarketplaceService {

    private apiUrl = environment.apiUrl + "/marketplace";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<Marketplace[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<Marketplace[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<Marketplace> {
        return this.http.get<Marketplace>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<Marketplace>): Observable<Marketplace> {
        return this.http.post<Marketplace>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<Marketplace>): Observable<Marketplace> {
        return this.http.put<Marketplace>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<Marketplace>): Observable<Marketplace> {
        return this.http.patch<Marketplace>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
