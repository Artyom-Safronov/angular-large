import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { ForgotPasswordFormComponent } from "./forgot-password-form/forgot-password-form.component";

const routes: Routes = [
        { path: "", component: ForgotPasswordFormComponent }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class ForgotPasswordRoutingModule {}
