import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { Webhooks } from "../models/webhooks.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class WebhooksService {

    private apiUrl = environment.apiUrl + "/webhooks";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<Webhooks[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<Webhooks[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<Webhooks> {
        return this.http.get<Webhooks>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<Webhooks>): Observable<Webhooks> {
        return this.http.post<Webhooks>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<Webhooks>): Observable<Webhooks> {
        return this.http.put<Webhooks>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<Webhooks>): Observable<Webhooks> {
        return this.http.patch<Webhooks>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
