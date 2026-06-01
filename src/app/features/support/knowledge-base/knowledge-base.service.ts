import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { KnowledgeBase } from "../models/knowledge-base.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class KnowledgeBaseService {

    private apiUrl = environment.apiUrl + "/knowledge-base";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<KnowledgeBase[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<KnowledgeBase[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<KnowledgeBase> {
        return this.http.get<KnowledgeBase>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<KnowledgeBase>): Observable<KnowledgeBase> {
        return this.http.post<KnowledgeBase>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<KnowledgeBase>): Observable<KnowledgeBase> {
        return this.http.put<KnowledgeBase>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<KnowledgeBase>): Observable<KnowledgeBase> {
        return this.http.patch<KnowledgeBase>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
