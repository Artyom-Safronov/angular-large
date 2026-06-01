import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { CarrierListComponent } from "./carrier-list/carrier-list.component";

const routes: Routes = [
        { path: "", component: CarrierListComponent }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class CarriersRoutingModule {}
