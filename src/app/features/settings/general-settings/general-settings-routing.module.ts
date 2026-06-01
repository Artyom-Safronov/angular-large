import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { GeneralFormComponent } from "./general-form/general-form.component";

const routes: Routes = [
        { path: "", component: GeneralFormComponent }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class GeneralSettingsRoutingModule {}
