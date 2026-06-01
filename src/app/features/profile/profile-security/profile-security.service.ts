import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { ProfileSecurity } from "../models/profile-security.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class ProfileSecurityService {

    private apiUrl = environment.apiUrl + "/profile-security";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<ProfileSecurity[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<ProfileSecurity[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<ProfileSecurity> {
        return this.http.get<ProfileSecurity>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<ProfileSecurity>): Observable<ProfileSecurity> {
        return this.http.post<ProfileSecurity>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<ProfileSecurity>): Observable<ProfileSecurity> {
        return this.http.put<ProfileSecurity>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<ProfileSecurity>): Observable<ProfileSecurity> {
        return this.http.patch<ProfileSecurity>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
