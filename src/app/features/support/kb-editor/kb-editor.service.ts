import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { KbEditor } from "../models/kb-editor.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class KbEditorService {

    private apiUrl = environment.apiUrl + "/kb-editor";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<KbEditor[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<KbEditor[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<KbEditor> {
        return this.http.get<KbEditor>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<KbEditor>): Observable<KbEditor> {
        return this.http.post<KbEditor>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<KbEditor>): Observable<KbEditor> {
        return this.http.put<KbEditor>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<KbEditor>): Observable<KbEditor> {
        return this.http.patch<KbEditor>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
