import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { SearchResults } from "../models/search-results.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class SearchResultsService {

    private apiUrl = environment.apiUrl + "/search-results";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<SearchResults[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<SearchResults[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<SearchResults> {
        return this.http.get<SearchResults>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<SearchResults>): Observable<SearchResults> {
        return this.http.post<SearchResults>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<SearchResults>): Observable<SearchResults> {
        return this.http.put<SearchResults>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<SearchResults>): Observable<SearchResults> {
        return this.http.patch<SearchResults>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
