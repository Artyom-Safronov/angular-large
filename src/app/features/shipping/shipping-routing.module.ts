import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { ShippingPageComponent } from "./shipping-page/shipping-page.component";

const routes: Routes = [
        { path: "", pathMatch: "full", component: ShippingPageComponent },
        {
            path: "shipment-list",
            loadChildren: () => import("./shipment-list/shipment-list-routing.module").then(m => m.ShipmentListRoutingModule)
        },
        {
            path: "shipment-detail",
            loadChildren: () => import("./shipment-detail/shipment-detail-routing.module").then(m => m.ShipmentDetailRoutingModule)
        },
        {
            path: "shipping-methods",
            loadChildren: () => import("./shipping-methods/shipping-methods-routing.module").then(m => m.ShippingMethodsRoutingModule)
        },
        {
            path: "carriers",
            loadChildren: () => import("./carriers/carriers-routing.module").then(m => m.CarriersRoutingModule)
        },
        {
            path: "tracking",
            loadChildren: () => import("./tracking/tracking-routing.module").then(m => m.TrackingRoutingModule)
        },
        {
            path: "shipping-zones",
            loadChildren: () => import("./shipping-zones/shipping-zones-routing.module").then(m => m.ShippingZonesRoutingModule)
        }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class ShippingRoutingModule {}
