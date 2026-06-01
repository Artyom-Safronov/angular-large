import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { UserPermissions } from "../models/user-permissions.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class UserPermissionsService {

    private apiUrl = environment.apiUrl + "/user-permissions";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<UserPermissions[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<UserPermissions[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<UserPermissions> {
        return this.http.get<UserPermissions>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<UserPermissions>): Observable<UserPermissions> {
        return this.http.post<UserPermissions>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<UserPermissions>): Observable<UserPermissions> {
        return this.http.put<UserPermissions>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<UserPermissions>): Observable<UserPermissions> {
        return this.http.patch<UserPermissions>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
