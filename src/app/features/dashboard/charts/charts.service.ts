import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { Charts } from "../models/charts.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class ChartsService {

    private apiUrl = environment.apiUrl + "/charts";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<Charts[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<Charts[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<Charts> {
        return this.http.get<Charts>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<Charts>): Observable<Charts> {
        return this.http.post<Charts>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<Charts>): Observable<Charts> {
        return this.http.put<Charts>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<Charts>): Observable<Charts> {
        return this.http.patch<Charts>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
