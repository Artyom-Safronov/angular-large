import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { ShippingReportTableComponent } from "./shipping-report-table/shipping-report-table.component";

const routes: Routes = [
        { path: "", component: ShippingReportTableComponent }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class ShippingReportRoutingModule {}
