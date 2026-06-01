import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { ReportsPageComponent } from "./reports-page/reports-page.component";

const routes: Routes = [
        { path: "", pathMatch: "full", component: ReportsPageComponent },
        {
            path: "sales-report",
            loadChildren: () => import("./sales-report/sales-report-routing.module").then(m => m.SalesReportRoutingModule)
        },
        {
            path: "inventory-report",
            loadChildren: () => import("./inventory-report/inventory-report-routing.module").then(m => m.InventoryReportRoutingModule)
        },
        {
            path: "customer-report",
            loadChildren: () => import("./customer-report/customer-report-routing.module").then(m => m.CustomerReportRoutingModule)
        },
        {
            path: "financial-report",
            loadChildren: () => import("./financial-report/financial-report-routing.module").then(m => m.FinancialReportRoutingModule)
        },
        {
            path: "shipping-report",
            loadChildren: () => import("./shipping-report/shipping-report-routing.module").then(m => m.ShippingReportRoutingModule)
        },
        {
            path: "tax-report",
            loadChildren: () => import("./tax-report/tax-report-routing.module").then(m => m.TaxReportRoutingModule)
        },
        {
            path: "report-scheduler",
            loadChildren: () => import("./report-scheduler/report-scheduler-routing.module").then(m => m.ReportSchedulerRoutingModule)
        },
        {
            path: "report-export",
            loadChildren: () => import("./report-export/report-export-routing.module").then(m => m.ReportExportRoutingModule)
        }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class ReportsRoutingModule {}
