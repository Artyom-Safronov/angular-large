import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { CreditNotes } from "../models/credit-notes.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class CreditNotesService {

    private apiUrl = environment.apiUrl + "/credit-notes";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<CreditNotes[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<CreditNotes[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<CreditNotes> {
        return this.http.get<CreditNotes>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<CreditNotes>): Observable<CreditNotes> {
        return this.http.post<CreditNotes>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<CreditNotes>): Observable<CreditNotes> {
        return this.http.put<CreditNotes>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<CreditNotes>): Observable<CreditNotes> {
        return this.http.patch<CreditNotes>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
