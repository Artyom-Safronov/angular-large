import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { Login } from "../models/login.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class LoginService {

    private apiUrl = environment.apiUrl + "/login";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<Login[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<Login[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<Login> {
        return this.http.get<Login>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<Login>): Observable<Login> {
        return this.http.post<Login>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<Login>): Observable<Login> {
        return this.http.put<Login>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<Login>): Observable<Login> {
        return this.http.patch<Login>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
