import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { Currencies } from "../models/currencies.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class CurrenciesService {

    private apiUrl = environment.apiUrl + "/currencies";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<Currencies[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<Currencies[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<Currencies> {
        return this.http.get<Currencies>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<Currencies>): Observable<Currencies> {
        return this.http.post<Currencies>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<Currencies>): Observable<Currencies> {
        return this.http.put<Currencies>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<Currencies>): Observable<Currencies> {
        return this.http.patch<Currencies>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
