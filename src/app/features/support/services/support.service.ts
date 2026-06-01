import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { Support } from "../models/support.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class SupportService {

    private apiUrl = environment.apiUrl + "/support";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<Support[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<Support[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<Support> {
        return this.http.get<Support>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<Support>): Observable<Support> {
        return this.http.post<Support>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<Support>): Observable<Support> {
        return this.http.put<Support>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<Support>): Observable<Support> {
        return this.http.patch<Support>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
