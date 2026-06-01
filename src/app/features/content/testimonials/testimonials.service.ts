import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { Testimonials } from "../models/testimonials.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class TestimonialsService {

    private apiUrl = environment.apiUrl + "/testimonials";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<Testimonials[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<Testimonials[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<Testimonials> {
        return this.http.get<Testimonials>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<Testimonials>): Observable<Testimonials> {
        return this.http.post<Testimonials>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<Testimonials>): Observable<Testimonials> {
        return this.http.put<Testimonials>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<Testimonials>): Observable<Testimonials> {
        return this.http.patch<Testimonials>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
