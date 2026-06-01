import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { ShipmentTableComponent } from "./shipment-table/shipment-table.component";

const routes: Routes = [
        { path: "", component: ShipmentTableComponent }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class ShipmentListRoutingModule {}
