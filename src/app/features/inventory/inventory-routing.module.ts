import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { InventoryPageComponent } from "./inventory-page/inventory-page.component";

const routes: Routes = [
        { path: "", pathMatch: "full", component: InventoryPageComponent },
        {
            path: "inventory-list",
            loadChildren: () => import("./inventory-list/inventory-list-routing.module").then(m => m.InventoryListRoutingModule)
        },
        {
            path: "inventory-detail",
            loadChildren: () => import("./inventory-detail/inventory-detail-routing.module").then(m => m.InventoryDetailRoutingModule)
        },
        {
            path: "stock-movements",
            loadChildren: () => import("./stock-movements/stock-movements-routing.module").then(m => m.StockMovementsRoutingModule)
        },
        {
            path: "stock-adjustments",
            loadChildren: () => import("./stock-adjustments/stock-adjustments-routing.module").then(m => m.StockAdjustmentsRoutingModule)
        },
        {
            path: "stock-alerts",
            loadChildren: () => import("./stock-alerts/stock-alerts-routing.module").then(m => m.StockAlertsRoutingModule)
        },
        {
            path: "warehouse",
            loadChildren: () => import("./warehouse/warehouse-routing.module").then(m => m.WarehouseRoutingModule)
        },
        {
            path: "stock-transfer",
            loadChildren: () => import("./stock-transfer/stock-transfer-routing.module").then(m => m.StockTransferRoutingModule)
        },
        {
            path: "stock-count",
            loadChildren: () => import("./stock-count/stock-count-routing.module").then(m => m.StockCountRoutingModule)
        }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class InventoryRoutingModule {}
