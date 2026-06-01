import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { NotificationSettings } from "../models/notification-settings.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class NotificationSettingsService {

    private apiUrl = environment.apiUrl + "/notification-settings";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<NotificationSettings[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<NotificationSettings[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<NotificationSettings> {
        return this.http.get<NotificationSettings>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<NotificationSettings>): Observable<NotificationSettings> {
        return this.http.post<NotificationSettings>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<NotificationSettings>): Observable<NotificationSettings> {
        return this.http.put<NotificationSettings>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<NotificationSettings>): Observable<NotificationSettings> {
        return this.http.patch<NotificationSettings>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
