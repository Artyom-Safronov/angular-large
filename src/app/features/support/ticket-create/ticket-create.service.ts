import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { TicketCreate } from "../models/ticket-create.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class TicketCreateService {

    private apiUrl = environment.apiUrl + "/ticket-create";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<TicketCreate[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<TicketCreate[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<TicketCreate> {
        return this.http.get<TicketCreate>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<TicketCreate>): Observable<TicketCreate> {
        return this.http.post<TicketCreate>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<TicketCreate>): Observable<TicketCreate> {
        return this.http.put<TicketCreate>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<TicketCreate>): Observable<TicketCreate> {
        return this.http.patch<TicketCreate>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
