import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { UserActivity } from "../models/user-activity.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class UserActivityService {

    private apiUrl = environment.apiUrl + "/user-activity";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<UserActivity[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<UserActivity[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<UserActivity> {
        return this.http.get<UserActivity>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<UserActivity>): Observable<UserActivity> {
        return this.http.post<UserActivity>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<UserActivity>): Observable<UserActivity> {
        return this.http.put<UserActivity>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<UserActivity>): Observable<UserActivity> {
        return this.http.patch<UserActivity>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
