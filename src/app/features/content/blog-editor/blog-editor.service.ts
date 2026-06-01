import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { BlogEditor } from "../models/blog-editor.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class BlogEditorService {

    private apiUrl = environment.apiUrl + "/blog-editor";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<BlogEditor[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<BlogEditor[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<BlogEditor> {
        return this.http.get<BlogEditor>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<BlogEditor>): Observable<BlogEditor> {
        return this.http.post<BlogEditor>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<BlogEditor>): Observable<BlogEditor> {
        return this.http.put<BlogEditor>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<BlogEditor>): Observable<BlogEditor> {
        return this.http.patch<BlogEditor>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
