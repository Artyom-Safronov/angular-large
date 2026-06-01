import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { AdjustmentFormComponent } from "./adjustment-form/adjustment-form.component";

const routes: Routes = [
        { path: "", component: AdjustmentFormComponent }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class StockAdjustmentsRoutingModule {}
