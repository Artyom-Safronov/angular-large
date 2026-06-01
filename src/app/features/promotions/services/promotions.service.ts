import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { Promotions } from "../models/promotions.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class PromotionsService {

    private apiUrl = environment.apiUrl + "/promotions";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<Promotions[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<Promotions[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<Promotions> {
        return this.http.get<Promotions>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<Promotions>): Observable<Promotions> {
        return this.http.post<Promotions>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<Promotions>): Observable<Promotions> {
        return this.http.put<Promotions>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<Promotions>): Observable<Promotions> {
        return this.http.patch<Promotions>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
