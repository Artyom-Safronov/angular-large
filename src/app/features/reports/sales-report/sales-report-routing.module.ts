import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { SalesReportTableComponent } from "./sales-report-table/sales-report-table.component";

const routes: Routes = [
        { path: "", component: SalesReportTableComponent }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class SalesReportRoutingModule {}
