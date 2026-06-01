import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { Tracking } from "../models/tracking.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class TrackingService {

    private apiUrl = environment.apiUrl + "/tracking";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<Tracking[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<Tracking[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<Tracking> {
        return this.http.get<Tracking>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<Tracking>): Observable<Tracking> {
        return this.http.post<Tracking>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<Tracking>): Observable<Tracking> {
        return this.http.put<Tracking>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<Tracking>): Observable<Tracking> {
        return this.http.patch<Tracking>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
