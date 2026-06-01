import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { MethodListComponent } from "./method-list/method-list.component";

const routes: Routes = [
        { path: "", component: MethodListComponent }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class ShippingMethodsRoutingModule {}
