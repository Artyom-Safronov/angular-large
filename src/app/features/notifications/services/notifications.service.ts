import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { Notifications } from "../models/notifications.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class NotificationsService {

    private apiUrl = environment.apiUrl + "/notifications";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<Notifications[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<Notifications[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<Notifications> {
        return this.http.get<Notifications>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<Notifications>): Observable<Notifications> {
        return this.http.post<Notifications>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<Notifications>): Observable<Notifications> {
        return this.http.put<Notifications>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<Notifications>): Observable<Notifications> {
        return this.http.patch<Notifications>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
