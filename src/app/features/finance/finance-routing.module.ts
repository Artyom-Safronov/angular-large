import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { FinancePageComponent } from "./finance-page/finance-page.component";

const routes: Routes = [
        { path: "", pathMatch: "full", component: FinancePageComponent },
        {
            path: "invoices",
            loadChildren: () => import("./invoices/invoices-routing.module").then(m => m.InvoicesRoutingModule)
        },
        {
            path: "invoice-detail",
            loadChildren: () => import("./invoice-detail/invoice-detail-routing.module").then(m => m.InvoiceDetailRoutingModule)
        },
        {
            path: "invoice-form",
            loadChildren: () => import("./invoice-form/invoice-form-routing.module").then(m => m.InvoiceFormRoutingModule)
        },
        {
            path: "payments",
            loadChildren: () => import("./payments/payments-routing.module").then(m => m.PaymentsRoutingModule)
        },
        {
            path: "payment-detail",
            loadChildren: () => import("./payment-detail/payment-detail-routing.module").then(m => m.PaymentDetailRoutingModule)
        },
        {
            path: "credit-notes",
            loadChildren: () => import("./credit-notes/credit-notes-routing.module").then(m => m.CreditNotesRoutingModule)
        },
        {
            path: "expenses",
            loadChildren: () => import("./expenses/expenses-routing.module").then(m => m.ExpensesRoutingModule)
        },
        {
            path: "tax-rates",
            loadChildren: () => import("./tax-rates/tax-rates-routing.module").then(m => m.TaxRatesRoutingModule)
        },
        {
            path: "finance-reports",
            loadChildren: () => import("./finance-reports/finance-reports-routing.module").then(m => m.FinanceReportsRoutingModule)
        },
        {
            path: "currencies",
            loadChildren: () => import("./currencies/currencies-routing.module").then(m => m.CurrenciesRoutingModule)
        }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class FinanceRoutingModule {}
