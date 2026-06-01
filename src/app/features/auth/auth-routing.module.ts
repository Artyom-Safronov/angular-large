import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { AuthLayoutComponent } from "./auth-layout/auth-layout.component";

const routes: Routes = [
    {
        path: "",
        component: AuthLayoutComponent,
        children: [
            { path: "", redirectTo: "login", pathMatch: "full" },
            {
                path: "login",
                loadChildren: () => import("./login/login.module").then(m => m.LoginModule)
            },
            {
                path: "register",
                loadChildren: () => import("./register/register-routing.module").then(m => m.RegisterRoutingModule)
            },
            {
                path: "forgot-password",
                loadChildren: () => import("./forgot-password/forgot-password-routing.module").then(m => m.ForgotPasswordRoutingModule)
            },
            {
                path: "reset-password",
                loadChildren: () => import("./reset-password/reset-password-routing.module").then(m => m.ResetPasswordRoutingModule)
            },
            {
                path: "two-factor",
                loadChildren: () => import("./two-factor/two-factor-routing.module").then(m => m.TwoFactorRoutingModule)
            }
        ]
    }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class AuthRoutingModule {}
