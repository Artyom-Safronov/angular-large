import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { Search } from "../models/search.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class SearchService {

    private apiUrl = environment.apiUrl + "/search";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<Search[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<Search[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<Search> {
        return this.http.get<Search>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<Search>): Observable<Search> {
        return this.http.post<Search>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<Search>): Observable<Search> {
        return this.http.put<Search>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<Search>): Observable<Search> {
        return this.http.patch<Search>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
