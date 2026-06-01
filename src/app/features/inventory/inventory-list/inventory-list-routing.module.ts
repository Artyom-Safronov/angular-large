import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { InventoryTableComponent } from "./inventory-table/inventory-table.component";

const routes: Routes = [
        { path: "", component: InventoryTableComponent }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class InventoryListRoutingModule {}
