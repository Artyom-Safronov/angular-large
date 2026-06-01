import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { Content } from "../models/content.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class ContentService {

    private apiUrl = environment.apiUrl + "/content";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<Content[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<Content[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<Content> {
        return this.http.get<Content>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<Content>): Observable<Content> {
        return this.http.post<Content>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<Content>): Observable<Content> {
        return this.http.put<Content>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<Content>): Observable<Content> {
        return this.http.patch<Content>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
