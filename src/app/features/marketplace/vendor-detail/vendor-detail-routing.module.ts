import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { VendorInfoCardComponent } from "./vendor-info-card/vendor-info-card.component";

const routes: Routes = [
        { path: "", component: VendorInfoCardComponent }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class VendorDetailRoutingModule {}
