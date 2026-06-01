import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { SecurityFormComponent } from "./security-form/security-form.component";

const routes: Routes = [
        { path: "", component: SecurityFormComponent }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class SecuritySettingsRoutingModule {}
