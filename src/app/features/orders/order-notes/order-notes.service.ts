import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { OrderNotes } from "../models/order-notes.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class OrderNotesService {

    private apiUrl = environment.apiUrl + "/order-notes";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<OrderNotes[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<OrderNotes[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<OrderNotes> {
        return this.http.get<OrderNotes>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<OrderNotes>): Observable<OrderNotes> {
        return this.http.post<OrderNotes>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<OrderNotes>): Observable<OrderNotes> {
        return this.http.put<OrderNotes>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<OrderNotes>): Observable<OrderNotes> {
        return this.http.patch<OrderNotes>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
