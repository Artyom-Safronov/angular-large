import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { OrderSummaryCardComponent } from "./order-summary-card/order-summary-card.component";

const routes: Routes = [
        { path: "", component: OrderSummaryCardComponent }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class OrderDetailRoutingModule {}
