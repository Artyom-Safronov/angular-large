import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { InvoiceHeaderComponent } from "./invoice-header/invoice-header.component";

const routes: Routes = [
        { path: "", component: InvoiceHeaderComponent }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class InvoiceDetailRoutingModule {}
