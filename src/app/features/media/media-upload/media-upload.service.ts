import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { MediaUpload } from "../models/media-upload.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class MediaUploadService {

    private apiUrl = environment.apiUrl + "/media-upload";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<MediaUpload[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<MediaUpload[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<MediaUpload> {
        return this.http.get<MediaUpload>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<MediaUpload>): Observable<MediaUpload> {
        return this.http.post<MediaUpload>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<MediaUpload>): Observable<MediaUpload> {
        return this.http.put<MediaUpload>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<MediaUpload>): Observable<MediaUpload> {
        return this.http.patch<MediaUpload>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
