import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { PermissionGroups } from "../models/permission-groups.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class PermissionGroupsService {

    private apiUrl = environment.apiUrl + "/permission-groups";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<PermissionGroups[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<PermissionGroups[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<PermissionGroups> {
        return this.http.get<PermissionGroups>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<PermissionGroups>): Observable<PermissionGroups> {
        return this.http.post<PermissionGroups>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<PermissionGroups>): Observable<PermissionGroups> {
        return this.http.put<PermissionGroups>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<PermissionGroups>): Observable<PermissionGroups> {
        return this.http.patch<PermissionGroups>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
