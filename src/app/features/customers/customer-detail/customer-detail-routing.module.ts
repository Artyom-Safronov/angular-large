import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { CustomerInfoCardComponent } from "./customer-info-card/customer-info-card.component";

const routes: Routes = [
        { path: "", component: CustomerInfoCardComponent }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class CustomerDetailRoutingModule {}
