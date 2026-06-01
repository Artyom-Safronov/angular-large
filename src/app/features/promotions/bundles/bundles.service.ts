import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { Bundles } from "../models/bundles.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class BundlesService {

    private apiUrl = environment.apiUrl + "/bundles";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<Bundles[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<Bundles[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<Bundles> {
        return this.http.get<Bundles>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<Bundles>): Observable<Bundles> {
        return this.http.post<Bundles>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<Bundles>): Observable<Bundles> {
        return this.http.put<Bundles>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<Bundles>): Observable<Bundles> {
        return this.http.patch<Bundles>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
