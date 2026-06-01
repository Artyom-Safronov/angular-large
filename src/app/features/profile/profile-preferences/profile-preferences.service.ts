import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { ProfilePreferences } from "../models/profile-preferences.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class ProfilePreferencesService {

    private apiUrl = environment.apiUrl + "/profile-preferences";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<ProfilePreferences[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<ProfilePreferences[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<ProfilePreferences> {
        return this.http.get<ProfilePreferences>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<ProfilePreferences>): Observable<ProfilePreferences> {
        return this.http.post<ProfilePreferences>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<ProfilePreferences>): Observable<ProfilePreferences> {
        return this.http.put<ProfilePreferences>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<ProfilePreferences>): Observable<ProfilePreferences> {
        return this.http.patch<ProfilePreferences>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
