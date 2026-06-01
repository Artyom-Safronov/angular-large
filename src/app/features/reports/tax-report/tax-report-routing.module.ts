import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { TaxReportTableComponent } from "./tax-report-table/tax-report-table.component";

const routes: Routes = [
        { path: "", component: TaxReportTableComponent }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class TaxReportRoutingModule {}
