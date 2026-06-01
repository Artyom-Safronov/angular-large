import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { PushNotifications } from "../models/push-notifications.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class PushNotificationsService {

    private apiUrl = environment.apiUrl + "/push-notifications";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<PushNotifications[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<PushNotifications[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<PushNotifications> {
        return this.http.get<PushNotifications>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<PushNotifications>): Observable<PushNotifications> {
        return this.http.post<PushNotifications>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<PushNotifications>): Observable<PushNotifications> {
        return this.http.put<PushNotifications>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<PushNotifications>): Observable<PushNotifications> {
        return this.http.patch<PushNotifications>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
