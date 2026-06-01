import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { FedexConfigFormComponent } from "./fedex-config-form/fedex-config-form.component";

const routes: Routes = [
        { path: "", component: FedexConfigFormComponent }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class ShippingProvidersRoutingModule {}
