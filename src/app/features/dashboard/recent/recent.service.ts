import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { Recent } from "../models/recent.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class RecentService {

    private apiUrl = environment.apiUrl + "/recent";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<Recent[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<Recent[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<Recent> {
        return this.http.get<Recent>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<Recent>): Observable<Recent> {
        return this.http.post<Recent>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<Recent>): Observable<Recent> {
        return this.http.put<Recent>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<Recent>): Observable<Recent> {
        return this.http.patch<Recent>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
