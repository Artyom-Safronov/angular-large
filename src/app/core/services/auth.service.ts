import { Injectable } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { Observable, BehaviorSubject } from "rxjs";
import { tap } from "rxjs/operators";
import { environment } from "@environments/environment";

export interface AuthUser {
    id: string;
    email: string;
    name: string;
    roles: string[];
    permissions: string[];
}

export interface LoginRequest {
    email: string;
    password: string;
}

export interface LoginResponse {
    token: string;
    refreshToken: string;
    user: AuthUser;
}

@Injectable({ providedIn: "root" })
export class AuthService {

    private readonly TOKEN_KEY = "auth_token";
    private readonly USER_KEY = "auth_user";

    private currentUser$ = new BehaviorSubject<AuthUser | null>(this.getStoredUser());

    readonly user$ = this.currentUser$.asObservable();

    constructor(private http: HttpClient) {}

    login(credentials: LoginRequest): Observable<LoginResponse> {
        return this.http.post<LoginResponse>(environment.apiUrl + "/auth/login", credentials).pipe(
            tap(res => {
                localStorage.setItem(this.TOKEN_KEY, res.token);
                localStorage.setItem(this.USER_KEY, JSON.stringify(res.user));
                this.currentUser$.next(res.user);
            })
        );
    }

    fakeLogin(username: string, password: string): boolean {
        if (username !== "admin" || password !== "admin") return false;
        const user: AuthUser = {
            id: "1",
            email: "admin@admin.com",
            name: "Admin",
            roles: ["admin"],
            permissions: ["*"]
        };
        localStorage.setItem(this.TOKEN_KEY, "fake-token");
        localStorage.setItem(this.USER_KEY, JSON.stringify(user));
        this.currentUser$.next(user);
        return true;
    }

    logout(): void {
        localStorage.removeItem(this.TOKEN_KEY);
        localStorage.removeItem(this.USER_KEY);
        this.currentUser$.next(null);
    }

    getToken(): string | null {
        return localStorage.getItem(this.TOKEN_KEY);
    }

    isAuthenticated(): boolean {
        return !!this.getToken();
    }

    hasRole(role: string): boolean {
        return this.currentUser$.value?.roles.includes(role) ?? false;
    }

    hasPermission(permission: string): boolean {
        return this.currentUser$.value?.permissions.includes(permission) ?? false;
    }

    getCurrentUser(): AuthUser | null {
        return this.currentUser$.value;
    }

    private getStoredUser(): AuthUser | null {
        try {
            const raw = localStorage.getItem(this.USER_KEY);
            return raw ? JSON.parse(raw) : null;
        } catch {
            return null;
        }
    }
}
