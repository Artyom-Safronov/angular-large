import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { LoyaltyPointsCardComponent } from "./loyalty-points-card/loyalty-points-card.component";

const routes: Routes = [
        { path: "", component: LoyaltyPointsCardComponent }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class CustomerLoyaltyRoutingModule {}
