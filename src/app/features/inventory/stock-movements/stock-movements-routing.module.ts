import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { MovementsTableComponent } from "./movements-table/movements-table.component";

const routes: Routes = [
        { path: "", component: MovementsTableComponent }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class StockMovementsRoutingModule {}
