import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { RoleList } from "../models/role-list.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class RoleListService {

    private apiUrl = environment.apiUrl + "/role-list";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<RoleList[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<RoleList[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<RoleList> {
        return this.http.get<RoleList>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<RoleList>): Observable<RoleList> {
        return this.http.post<RoleList>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<RoleList>): Observable<RoleList> {
        return this.http.put<RoleList>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<RoleList>): Observable<RoleList> {
        return this.http.patch<RoleList>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
