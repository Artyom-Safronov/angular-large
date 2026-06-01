import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { BundleListComponent } from "./bundle-list/bundle-list.component";

const routes: Routes = [
        { path: "", component: BundleListComponent }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class BundlesRoutingModule {}
