import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { PaymentInfoCardComponent } from "./payment-info-card/payment-info-card.component";

const routes: Routes = [
        { path: "", component: PaymentInfoCardComponent }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class PaymentDetailRoutingModule {}
