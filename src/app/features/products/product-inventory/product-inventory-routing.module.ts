import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { InventoryStatusBadgeComponent } from "./inventory-status-badge/inventory-status-badge.component";

const routes: Routes = [
        { path: "", component: InventoryStatusBadgeComponent }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class ProductInventoryRoutingModule {}
