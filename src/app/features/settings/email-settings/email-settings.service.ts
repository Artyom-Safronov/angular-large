import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { EmailSettings } from "../models/email-settings.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class EmailSettingsService {

    private apiUrl = environment.apiUrl + "/email-settings";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<EmailSettings[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<EmailSettings[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<EmailSettings> {
        return this.http.get<EmailSettings>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<EmailSettings>): Observable<EmailSettings> {
        return this.http.post<EmailSettings>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<EmailSettings>): Observable<EmailSettings> {
        return this.http.put<EmailSettings>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<EmailSettings>): Observable<EmailSettings> {
        return this.http.patch<EmailSettings>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
