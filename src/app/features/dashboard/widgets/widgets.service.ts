import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { Widgets } from "../models/widgets.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class WidgetsService {

    private apiUrl = environment.apiUrl + "/widgets";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<Widgets[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<Widgets[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<Widgets> {
        return this.http.get<Widgets>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<Widgets>): Observable<Widgets> {
        return this.http.post<Widgets>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<Widgets>): Observable<Widgets> {
        return this.http.put<Widgets>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<Widgets>): Observable<Widgets> {
        return this.http.patch<Widgets>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
