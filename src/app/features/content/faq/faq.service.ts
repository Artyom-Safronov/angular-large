import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { Faq } from "../models/faq.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class FaqService {

    private apiUrl = environment.apiUrl + "/faq";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<Faq[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<Faq[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<Faq> {
        return this.http.get<Faq>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<Faq>): Observable<Faq> {
        return this.http.post<Faq>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<Faq>): Observable<Faq> {
        return this.http.put<Faq>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<Faq>): Observable<Faq> {
        return this.http.patch<Faq>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
