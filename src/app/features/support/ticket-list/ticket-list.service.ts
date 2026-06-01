import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { TicketList } from "../models/ticket-list.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class TicketListService {

    private apiUrl = environment.apiUrl + "/ticket-list";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<TicketList[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<TicketList[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<TicketList> {
        return this.http.get<TicketList>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<TicketList>): Observable<TicketList> {
        return this.http.post<TicketList>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<TicketList>): Observable<TicketList> {
        return this.http.put<TicketList>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<TicketList>): Observable<TicketList> {
        return this.http.patch<TicketList>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
