import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { ShippingFormComponent } from "./shipping-form/shipping-form.component";

const routes: Routes = [
        { path: "", component: ShippingFormComponent }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class ShippingSettingsRoutingModule {}
