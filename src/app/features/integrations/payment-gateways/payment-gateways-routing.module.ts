import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { StripeConfigFormComponent } from "./stripe-config-form/stripe-config-form.component";

const routes: Routes = [
        { path: "", component: StripeConfigFormComponent }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class PaymentGatewaysRoutingModule {}
