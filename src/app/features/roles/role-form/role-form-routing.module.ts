import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { RoleBasicFormComponent } from "./role-basic-form/role-basic-form.component";

const routes: Routes = [
        { path: "", component: RoleBasicFormComponent }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class RoleFormRoutingModule {}
