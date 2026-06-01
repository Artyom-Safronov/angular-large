import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { InventoryReportTableComponent } from "./inventory-report-table/inventory-report-table.component";

const routes: Routes = [
        { path: "", component: InventoryReportTableComponent }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class InventoryReportRoutingModule {}
