import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { Suppliers } from "../models/suppliers.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class SuppliersService {

    private apiUrl = environment.apiUrl + "/suppliers";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<Suppliers[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<Suppliers[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<Suppliers> {
        return this.http.get<Suppliers>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<Suppliers>): Observable<Suppliers> {
        return this.http.post<Suppliers>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<Suppliers>): Observable<Suppliers> {
        return this.http.put<Suppliers>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<Suppliers>): Observable<Suppliers> {
        return this.http.patch<Suppliers>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
