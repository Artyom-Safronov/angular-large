import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { WorkflowBuilder } from "../models/workflow-builder.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class WorkflowBuilderService {

    private apiUrl = environment.apiUrl + "/workflow-builder";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<WorkflowBuilder[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<WorkflowBuilder[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<WorkflowBuilder> {
        return this.http.get<WorkflowBuilder>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<WorkflowBuilder>): Observable<WorkflowBuilder> {
        return this.http.post<WorkflowBuilder>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<WorkflowBuilder>): Observable<WorkflowBuilder> {
        return this.http.put<WorkflowBuilder>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<WorkflowBuilder>): Observable<WorkflowBuilder> {
        return this.http.patch<WorkflowBuilder>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
