import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { Backup } from "../models/backup.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class BackupService {

    private apiUrl = environment.apiUrl + "/backup";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<Backup[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<Backup[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<Backup> {
        return this.http.get<Backup>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<Backup>): Observable<Backup> {
        return this.http.post<Backup>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<Backup>): Observable<Backup> {
        return this.http.put<Backup>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<Backup>): Observable<Backup> {
        return this.http.patch<Backup>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
