import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { SmsNotifications } from "../models/sms-notifications.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class SmsNotificationsService {

    private apiUrl = environment.apiUrl + "/sms-notifications";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<SmsNotifications[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<SmsNotifications[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<SmsNotifications> {
        return this.http.get<SmsNotifications>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<SmsNotifications>): Observable<SmsNotifications> {
        return this.http.post<SmsNotifications>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<SmsNotifications>): Observable<SmsNotifications> {
        return this.http.put<SmsNotifications>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<SmsNotifications>): Observable<SmsNotifications> {
        return this.http.patch<SmsNotifications>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
