import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { MediaGallery } from "../models/media-gallery.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class MediaGalleryService {

    private apiUrl = environment.apiUrl + "/media-gallery";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<MediaGallery[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<MediaGallery[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<MediaGallery> {
        return this.http.get<MediaGallery>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<MediaGallery>): Observable<MediaGallery> {
        return this.http.post<MediaGallery>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<MediaGallery>): Observable<MediaGallery> {
        return this.http.put<MediaGallery>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<MediaGallery>): Observable<MediaGallery> {
        return this.http.patch<MediaGallery>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
