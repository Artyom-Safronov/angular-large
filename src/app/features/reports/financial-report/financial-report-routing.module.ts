import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { FinancialReportTableComponent } from "./financial-report-table/financial-report-table.component";

const routes: Routes = [
        { path: "", component: FinancialReportTableComponent }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class FinancialReportRoutingModule {}
