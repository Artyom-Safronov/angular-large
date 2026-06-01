import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { TaxFormComponent } from "./tax-form/tax-form.component";

const routes: Routes = [
        { path: "", component: TaxFormComponent }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class TaxSettingsRoutingModule {}
