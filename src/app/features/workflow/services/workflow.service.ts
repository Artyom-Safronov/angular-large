import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { Workflow } from "../models/workflow.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class WorkflowService {

    private apiUrl = environment.apiUrl + "/workflow";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<Workflow[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<Workflow[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<Workflow> {
        return this.http.get<Workflow>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<Workflow>): Observable<Workflow> {
        return this.http.post<Workflow>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<Workflow>): Observable<Workflow> {
        return this.http.put<Workflow>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<Workflow>): Observable<Workflow> {
        return this.http.patch<Workflow>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
