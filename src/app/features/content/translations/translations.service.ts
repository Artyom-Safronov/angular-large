import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { Translations } from "../models/translations.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class TranslationsService {

    private apiUrl = environment.apiUrl + "/translations";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<Translations[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<Translations[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<Translations> {
        return this.http.get<Translations>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<Translations>): Observable<Translations> {
        return this.http.post<Translations>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<Translations>): Observable<Translations> {
        return this.http.put<Translations>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<Translations>): Observable<Translations> {
        return this.http.patch<Translations>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
