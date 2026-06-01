import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { TicketDetail } from "../models/ticket-detail.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class TicketDetailService {

    private apiUrl = environment.apiUrl + "/ticket-detail";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<TicketDetail[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<TicketDetail[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<TicketDetail> {
        return this.http.get<TicketDetail>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<TicketDetail>): Observable<TicketDetail> {
        return this.http.post<TicketDetail>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<TicketDetail>): Observable<TicketDetail> {
        return this.http.put<TicketDetail>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<TicketDetail>): Observable<TicketDetail> {
        return this.http.patch<TicketDetail>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
