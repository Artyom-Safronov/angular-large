import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { DiscountList } from "../models/discount-list.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class DiscountListService {

    private apiUrl = environment.apiUrl + "/discount-list";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<DiscountList[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<DiscountList[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<DiscountList> {
        return this.http.get<DiscountList>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<DiscountList>): Observable<DiscountList> {
        return this.http.post<DiscountList>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<DiscountList>): Observable<DiscountList> {
        return this.http.put<DiscountList>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<DiscountList>): Observable<DiscountList> {
        return this.http.patch<DiscountList>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
