import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { PermissionMatrix } from "../models/permission-matrix.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class PermissionMatrixService {

    private apiUrl = environment.apiUrl + "/permission-matrix";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<PermissionMatrix[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<PermissionMatrix[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<PermissionMatrix> {
        return this.http.get<PermissionMatrix>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<PermissionMatrix>): Observable<PermissionMatrix> {
        return this.http.post<PermissionMatrix>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<PermissionMatrix>): Observable<PermissionMatrix> {
        return this.http.put<PermissionMatrix>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<PermissionMatrix>): Observable<PermissionMatrix> {
        return this.http.patch<PermissionMatrix>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
