import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { Carriers } from "../models/carriers.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class CarriersService {

    private apiUrl = environment.apiUrl + "/carriers";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<Carriers[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<Carriers[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<Carriers> {
        return this.http.get<Carriers>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<Carriers>): Observable<Carriers> {
        return this.http.post<Carriers>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<Carriers>): Observable<Carriers> {
        return this.http.put<Carriers>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<Carriers>): Observable<Carriers> {
        return this.http.patch<Carriers>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
