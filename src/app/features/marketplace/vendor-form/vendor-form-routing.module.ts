import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { VendorBasicFormComponent } from "./vendor-basic-form/vendor-basic-form.component";

const routes: Routes = [
        { path: "", component: VendorBasicFormComponent }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class VendorFormRoutingModule {}
