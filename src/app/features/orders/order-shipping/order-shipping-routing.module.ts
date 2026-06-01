import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { ShippingInfoCardComponent } from "./shipping-info-card/shipping-info-card.component";

const routes: Routes = [
        { path: "", component: ShippingInfoCardComponent }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class OrderShippingRoutingModule {}
