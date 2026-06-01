import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { RouterModule } from "@angular/router";
import { TranslateModule } from "@ngx-translate/core";
import { ButtonModule } from "primeng/button";
import { InputTextModule } from "primeng/inputtext";
import { PasswordModule } from "primeng/password";
import { CheckboxModule } from "primeng/checkbox";
import { CardModule } from "primeng/card";
import { LoginRoutingModule } from "./login-routing.module";
import { LoginFormComponent } from "./login-form/login-form.component";
import { LoginSocialComponent } from "./login-social/login-social.component";
import { LoginHeaderComponent } from "./login-header/login-header.component";
import { RememberMeCheckboxComponent } from "./remember-me-checkbox/remember-me-checkbox.component";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        ReactiveFormsModule,
        RouterModule,
        TranslateModule,
        ButtonModule,
        InputTextModule,
        PasswordModule,
        CheckboxModule,
        CardModule,
        LoginRoutingModule,
        LoginFormComponent,
        LoginSocialComponent,
        LoginHeaderComponent,
        RememberMeCheckboxComponent
    ]
})
export class LoginModule {}
