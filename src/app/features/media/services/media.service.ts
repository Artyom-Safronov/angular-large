import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { Media } from "../models/media.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class MediaService {

    private apiUrl = environment.apiUrl + "/media";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<Media[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<Media[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<Media> {
        return this.http.get<Media>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<Media>): Observable<Media> {
        return this.http.post<Media>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<Media>): Observable<Media> {
        return this.http.put<Media>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<Media>): Observable<Media> {
        return this.http.patch<Media>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
