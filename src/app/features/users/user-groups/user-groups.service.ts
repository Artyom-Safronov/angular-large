import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { UserGroups } from "../models/user-groups.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class UserGroupsService {

    private apiUrl = environment.apiUrl + "/user-groups";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<UserGroups[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<UserGroups[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<UserGroups> {
        return this.http.get<UserGroups>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<UserGroups>): Observable<UserGroups> {
        return this.http.post<UserGroups>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<UserGroups>): Observable<UserGroups> {
        return this.http.put<UserGroups>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<UserGroups>): Observable<UserGroups> {
        return this.http.patch<UserGroups>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
