import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { ProfileSettings } from "../models/profile-settings.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class ProfileSettingsService {

    private apiUrl = environment.apiUrl + "/profile-settings";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<ProfileSettings[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<ProfileSettings[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<ProfileSettings> {
        return this.http.get<ProfileSettings>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<ProfileSettings>): Observable<ProfileSettings> {
        return this.http.post<ProfileSettings>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<ProfileSettings>): Observable<ProfileSettings> {
        return this.http.put<ProfileSettings>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<ProfileSettings>): Observable<ProfileSettings> {
        return this.http.patch<ProfileSettings>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
