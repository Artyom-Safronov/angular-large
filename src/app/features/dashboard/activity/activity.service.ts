import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { Activity } from "../models/activity.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class ActivityService {

    private apiUrl = environment.apiUrl + "/activity";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<Activity[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<Activity[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<Activity> {
        return this.http.get<Activity>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<Activity>): Observable<Activity> {
        return this.http.post<Activity>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<Activity>): Observable<Activity> {
        return this.http.put<Activity>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<Activity>): Observable<Activity> {
        return this.http.patch<Activity>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
