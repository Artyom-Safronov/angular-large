import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { PageEditor } from "../models/page-editor.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class PageEditorService {

    private apiUrl = environment.apiUrl + "/page-editor";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<PageEditor[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<PageEditor[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<PageEditor> {
        return this.http.get<PageEditor>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<PageEditor>): Observable<PageEditor> {
        return this.http.post<PageEditor>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<PageEditor>): Observable<PageEditor> {
        return this.http.put<PageEditor>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<PageEditor>): Observable<PageEditor> {
        return this.http.patch<PageEditor>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
