import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { StatusFlowStepperComponent } from "./status-flow-stepper/status-flow-stepper.component";

const routes: Routes = [
        { path: "", component: StatusFlowStepperComponent }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class OrderStatusRoutingModule {}
