import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { ProfileNotifications } from "../models/profile-notifications.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class ProfileNotificationsService {

    private apiUrl = environment.apiUrl + "/profile-notifications";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<ProfileNotifications[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<ProfileNotifications[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<ProfileNotifications> {
        return this.http.get<ProfileNotifications>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<ProfileNotifications>): Observable<ProfileNotifications> {
        return this.http.post<ProfileNotifications>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<ProfileNotifications>): Observable<ProfileNotifications> {
        return this.http.put<ProfileNotifications>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<ProfileNotifications>): Observable<ProfileNotifications> {
        return this.http.patch<ProfileNotifications>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
