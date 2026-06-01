import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { ShipmentInfoCardComponent } from "./shipment-info-card/shipment-info-card.component";

const routes: Routes = [
        { path: "", component: ShipmentInfoCardComponent }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class ShipmentDetailRoutingModule {}
