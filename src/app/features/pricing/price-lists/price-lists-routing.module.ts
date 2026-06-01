import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { PriceListTableComponent } from "./price-list-table/price-list-table.component";

const routes: Routes = [
        { path: "", component: PriceListTableComponent }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class PriceListsRoutingModule {}
