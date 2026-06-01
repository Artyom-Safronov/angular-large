import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { RoleDetail } from "../models/role-detail.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class RoleDetailService {

    private apiUrl = environment.apiUrl + "/role-detail";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<RoleDetail[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<RoleDetail[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<RoleDetail> {
        return this.http.get<RoleDetail>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<RoleDetail>): Observable<RoleDetail> {
        return this.http.post<RoleDetail>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<RoleDetail>): Observable<RoleDetail> {
        return this.http.put<RoleDetail>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<RoleDetail>): Observable<RoleDetail> {
        return this.http.patch<RoleDetail>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
