import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { ProductReviews } from "../models/product-reviews.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class ProductReviewsService {

    private apiUrl = environment.apiUrl + "/product-reviews";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<ProductReviews[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<ProductReviews[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<ProductReviews> {
        return this.http.get<ProductReviews>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<ProductReviews>): Observable<ProductReviews> {
        return this.http.post<ProductReviews>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<ProductReviews>): Observable<ProductReviews> {
        return this.http.put<ProductReviews>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<ProductReviews>): Observable<ProductReviews> {
        return this.http.patch<ProductReviews>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
