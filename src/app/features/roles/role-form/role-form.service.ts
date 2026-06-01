import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { RoleForm } from "../models/role-form.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class RoleFormService {

    private apiUrl = environment.apiUrl + "/role-form";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<RoleForm[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<RoleForm[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<RoleForm> {
        return this.http.get<RoleForm>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<RoleForm>): Observable<RoleForm> {
        return this.http.post<RoleForm>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<RoleForm>): Observable<RoleForm> {
        return this.http.put<RoleForm>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<RoleForm>): Observable<RoleForm> {
        return this.http.patch<RoleForm>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
