import { Component, OnInit, OnDestroy, inject } from "@angular/core";
import {
    FormBuilder,
    FormGroup,
    Validators,
    FormsModule,
    ReactiveFormsModule
} from "@angular/forms";
import { Router, RouterLink } from "@angular/router";
import { Subject } from "rxjs";
import { TranslateModule } from "@ngx-translate/core";
import { InputText } from "primeng/inputtext";
import { Password } from "primeng/password";
import { Checkbox } from "primeng/checkbox";
import { Button } from "primeng/button";
import { NgIf } from "@angular/common";
import { AuthService } from "@core/services/auth.service";

@Component({
    selector: "app-login-form",
    templateUrl: "./login-form.component.html",
    styleUrls: ["./login-form.component.css"],
    imports: [
        FormsModule,
        ReactiveFormsModule,
        InputText,
        Password,
        Checkbox,
        RouterLink,
        Button,
        NgIf,
        TranslateModule
    ]
})
export class LoginFormComponent implements OnInit, OnDestroy {
    form!: FormGroup;
    loading = false;
    loginError = false;

    private fb = inject(FormBuilder);
    private router = inject(Router);
    private authService = inject(AuthService);
    private destroy$ = new Subject<void>();

    ngOnInit(): void {
        this.form = this.fb.group({
            username: ["", Validators.required],
            password: ["", Validators.required],
            remember: [true]
        });
    }

    onSubmit(): void {
        if (this.form.invalid) return;
        this.loading = true;
        this.loginError = false;

        setTimeout(() => {
            const { username, password } = this.form.value;
            if (this.authService.fakeLogin(username, password)) {
                this.router.navigate(["/dashboard"]);
            } else {
                this.loginError = true;
                this.loading = false;
            }
        }, 800);
    }

    ngOnDestroy(): void {
        this.destroy$.next();
        this.destroy$.complete();
    }
}
