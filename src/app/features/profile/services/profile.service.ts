import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { Profile } from "../models/profile.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class ProfileService {

    private apiUrl = environment.apiUrl + "/profile";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<Profile[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<Profile[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<Profile> {
        return this.http.get<Profile>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<Profile>): Observable<Profile> {
        return this.http.post<Profile>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<Profile>): Observable<Profile> {
        return this.http.put<Profile>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<Profile>): Observable<Profile> {
        return this.http.patch<Profile>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
