import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { TemplateEditor } from "../models/template-editor.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class TemplateEditorService {

    private apiUrl = environment.apiUrl + "/template-editor";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<TemplateEditor[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<TemplateEditor[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<TemplateEditor> {
        return this.http.get<TemplateEditor>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<TemplateEditor>): Observable<TemplateEditor> {
        return this.http.post<TemplateEditor>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<TemplateEditor>): Observable<TemplateEditor> {
        return this.http.put<TemplateEditor>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<TemplateEditor>): Observable<TemplateEditor> {
        return this.http.patch<TemplateEditor>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
