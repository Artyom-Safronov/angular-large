import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { LiveChat } from "../models/live-chat.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class LiveChatService {

    private apiUrl = environment.apiUrl + "/live-chat";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<LiveChat[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<LiveChat[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<LiveChat> {
        return this.http.get<LiveChat>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<LiveChat>): Observable<LiveChat> {
        return this.http.post<LiveChat>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<LiveChat>): Observable<LiveChat> {
        return this.http.put<LiveChat>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<LiveChat>): Observable<LiveChat> {
        return this.http.patch<LiveChat>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
