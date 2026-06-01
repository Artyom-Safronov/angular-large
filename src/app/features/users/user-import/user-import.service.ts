import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { UserImport } from "../models/user-import.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class UserImportService {

    private apiUrl = environment.apiUrl + "/user-import";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<UserImport[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<UserImport[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<UserImport> {
        return this.http.get<UserImport>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<UserImport>): Observable<UserImport> {
        return this.http.post<UserImport>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<UserImport>): Observable<UserImport> {
        return this.http.put<UserImport>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<UserImport>): Observable<UserImport> {
        return this.http.patch<UserImport>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
