import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { CustomerReportTableComponent } from "./customer-report-table/customer-report-table.component";

const routes: Routes = [
        { path: "", component: CustomerReportTableComponent }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class CustomerReportRoutingModule {}
