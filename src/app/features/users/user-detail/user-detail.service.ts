import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { UserDetail } from "../models/user-detail.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class UserDetailService {

    private apiUrl = environment.apiUrl + "/user-detail";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<UserDetail[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<UserDetail[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<UserDetail> {
        return this.http.get<UserDetail>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<UserDetail>): Observable<UserDetail> {
        return this.http.post<UserDetail>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<UserDetail>): Observable<UserDetail> {
        return this.http.put<UserDetail>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<UserDetail>): Observable<UserDetail> {
        return this.http.patch<UserDetail>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
