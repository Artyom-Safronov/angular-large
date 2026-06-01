import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { InvoiceBasicFormComponent } from "./invoice-basic-form/invoice-basic-form.component";

const routes: Routes = [
        { path: "", component: InvoiceBasicFormComponent }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class InvoiceFormRoutingModule {}
