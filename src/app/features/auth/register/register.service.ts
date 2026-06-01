import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { Register } from "../models/register.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class RegisterService {

    private apiUrl = environment.apiUrl + "/register";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<Register[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<Register[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<Register> {
        return this.http.get<Register>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<Register>): Observable<Register> {
        return this.http.post<Register>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<Register>): Observable<Register> {
        return this.http.put<Register>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<Register>): Observable<Register> {
        return this.http.patch<Register>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
