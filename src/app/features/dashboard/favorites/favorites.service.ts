import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { Favorites } from "../models/favorites.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class FavoritesService {

    private apiUrl = environment.apiUrl + "/favorites";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<Favorites[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<Favorites[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<Favorites> {
        return this.http.get<Favorites>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<Favorites>): Observable<Favorites> {
        return this.http.post<Favorites>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<Favorites>): Observable<Favorites> {
        return this.http.put<Favorites>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<Favorites>): Observable<Favorites> {
        return this.http.patch<Favorites>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
