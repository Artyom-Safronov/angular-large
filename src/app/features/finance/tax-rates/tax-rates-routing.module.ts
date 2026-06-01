import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { TaxRateListComponent } from "./tax-rate-list/tax-rate-list.component";

const routes: Routes = [
        { path: "", component: TaxRateListComponent }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class TaxRatesRoutingModule {}
