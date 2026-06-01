import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { StockInfoCardComponent } from "./stock-info-card/stock-info-card.component";

const routes: Routes = [
        { path: "", component: StockInfoCardComponent }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class InventoryDetailRoutingModule {}
