import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { NotificationList } from "../models/notification-list.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class NotificationListService {

    private apiUrl = environment.apiUrl + "/notification-list";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<NotificationList[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<NotificationList[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<NotificationList> {
        return this.http.get<NotificationList>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<NotificationList>): Observable<NotificationList> {
        return this.http.post<NotificationList>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<NotificationList>): Observable<NotificationList> {
        return this.http.put<NotificationList>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<NotificationList>): Observable<NotificationList> {
        return this.http.patch<NotificationList>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
