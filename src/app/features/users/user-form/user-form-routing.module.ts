import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { UserBasicInfoFormComponent } from "./user-basic-info-form/user-basic-info-form.component";

const routes: Routes = [
        { path: "", component: UserBasicInfoFormComponent }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class UserFormRoutingModule {}
