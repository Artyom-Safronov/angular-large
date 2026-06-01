import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { Roles } from "../models/roles.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class RolesService {

    private apiUrl = environment.apiUrl + "/roles";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<Roles[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<Roles[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<Roles> {
        return this.http.get<Roles>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<Roles>): Observable<Roles> {
        return this.http.post<Roles>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<Roles>): Observable<Roles> {
        return this.http.put<Roles>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<Roles>): Observable<Roles> {
        return this.http.patch<Roles>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
