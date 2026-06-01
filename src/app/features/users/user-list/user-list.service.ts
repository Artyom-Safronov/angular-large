import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { UserList } from "../models/user-list.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class UserListService {

    private apiUrl = environment.apiUrl + "/user-list";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<UserList[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<UserList[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<UserList> {
        return this.http.get<UserList>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<UserList>): Observable<UserList> {
        return this.http.post<UserList>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<UserList>): Observable<UserList> {
        return this.http.put<UserList>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<UserList>): Observable<UserList> {
        return this.http.patch<UserList>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
