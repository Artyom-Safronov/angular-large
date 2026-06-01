import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { RefundFormComponent } from "./refund-form/refund-form.component";

const routes: Routes = [
        { path: "", component: RefundFormComponent }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class OrderRefundRoutingModule {}
