import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { Auth } from "../models/auth.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class AuthService {

    private apiUrl = environment.apiUrl + "/auth";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<Auth[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<Auth[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<Auth> {
        return this.http.get<Auth>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<Auth>): Observable<Auth> {
        return this.http.post<Auth>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<Auth>): Observable<Auth> {
        return this.http.put<Auth>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<Auth>): Observable<Auth> {
        return this.http.patch<Auth>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
