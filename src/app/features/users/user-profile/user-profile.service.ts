import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { UserProfile } from "../models/user-profile.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class UserProfileService {

    private apiUrl = environment.apiUrl + "/user-profile";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<UserProfile[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<UserProfile[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<UserProfile> {
        return this.http.get<UserProfile>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<UserProfile>): Observable<UserProfile> {
        return this.http.post<UserProfile>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<UserProfile>): Observable<UserProfile> {
        return this.http.put<UserProfile>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<UserProfile>): Observable<UserProfile> {
        return this.http.patch<UserProfile>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
