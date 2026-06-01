import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { KbArticle } from "../models/kb-article.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class KbArticleService {

    private apiUrl = environment.apiUrl + "/kb-article";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<KbArticle[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<KbArticle[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<KbArticle> {
        return this.http.get<KbArticle>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<KbArticle>): Observable<KbArticle> {
        return this.http.post<KbArticle>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<KbArticle>): Observable<KbArticle> {
        return this.http.put<KbArticle>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<KbArticle>): Observable<KbArticle> {
        return this.http.patch<KbArticle>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
