import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { Banners } from "../models/banners.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class BannersService {

    private apiUrl = environment.apiUrl + "/banners";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<Banners[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<Banners[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<Banners> {
        return this.http.get<Banners>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<Banners>): Observable<Banners> {
        return this.http.post<Banners>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<Banners>): Observable<Banners> {
        return this.http.put<Banners>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<Banners>): Observable<Banners> {
        return this.http.patch<Banners>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
