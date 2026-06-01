import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { Blog } from "../models/blog.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class BlogService {

    private apiUrl = environment.apiUrl + "/blog";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<Blog[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<Blog[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<Blog> {
        return this.http.get<Blog>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<Blog>): Observable<Blog> {
        return this.http.post<Blog>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<Blog>): Observable<Blog> {
        return this.http.put<Blog>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<Blog>): Observable<Blog> {
        return this.http.patch<Blog>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
