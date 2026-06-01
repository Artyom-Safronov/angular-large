import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { WorkflowList } from "../models/workflow-list.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class WorkflowListService {

    private apiUrl = environment.apiUrl + "/workflow-list";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<WorkflowList[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<WorkflowList[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<WorkflowList> {
        return this.http.get<WorkflowList>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<WorkflowList>): Observable<WorkflowList> {
        return this.http.post<WorkflowList>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<WorkflowList>): Observable<WorkflowList> {
        return this.http.put<WorkflowList>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<WorkflowList>): Observable<WorkflowList> {
        return this.http.patch<WorkflowList>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
