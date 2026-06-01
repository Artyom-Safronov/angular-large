import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { ImageEditor } from "../models/image-editor.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class ImageEditorService {

    private apiUrl = environment.apiUrl + "/image-editor";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<ImageEditor[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<ImageEditor[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<ImageEditor> {
        return this.http.get<ImageEditor>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<ImageEditor>): Observable<ImageEditor> {
        return this.http.post<ImageEditor>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<ImageEditor>): Observable<ImageEditor> {
        return this.http.put<ImageEditor>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<ImageEditor>): Observable<ImageEditor> {
        return this.http.patch<ImageEditor>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
