import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { EmailTemplates } from "../models/email-templates.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class EmailTemplatesService {

    private apiUrl = environment.apiUrl + "/email-templates";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<EmailTemplates[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<EmailTemplates[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<EmailTemplates> {
        return this.http.get<EmailTemplates>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<EmailTemplates>): Observable<EmailTemplates> {
        return this.http.post<EmailTemplates>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<EmailTemplates>): Observable<EmailTemplates> {
        return this.http.put<EmailTemplates>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<EmailTemplates>): Observable<EmailTemplates> {
        return this.http.patch<EmailTemplates>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
