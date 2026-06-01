import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { LoyaltyPrograms } from "../models/loyalty-programs.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class LoyaltyProgramsService {

    private apiUrl = environment.apiUrl + "/loyalty-programs";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<LoyaltyPrograms[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<LoyaltyPrograms[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<LoyaltyPrograms> {
        return this.http.get<LoyaltyPrograms>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<LoyaltyPrograms>): Observable<LoyaltyPrograms> {
        return this.http.post<LoyaltyPrograms>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<LoyaltyPrograms>): Observable<LoyaltyPrograms> {
        return this.http.put<LoyaltyPrograms>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<LoyaltyPrograms>): Observable<LoyaltyPrograms> {
        return this.http.patch<LoyaltyPrograms>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
