import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { UserForm } from "../models/user-form.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class UserFormService {

    private apiUrl = environment.apiUrl + "/user-form";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<UserForm[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<UserForm[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<UserForm> {
        return this.http.get<UserForm>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<UserForm>): Observable<UserForm> {
        return this.http.post<UserForm>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<UserForm>): Observable<UserForm> {
        return this.http.put<UserForm>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<UserForm>): Observable<UserForm> {
        return this.http.patch<UserForm>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
