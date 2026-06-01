import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { SupplierBasicFormComponent } from "./supplier-basic-form/supplier-basic-form.component";

const routes: Routes = [
        { path: "", component: SupplierBasicFormComponent }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class SupplierFormRoutingModule {}
