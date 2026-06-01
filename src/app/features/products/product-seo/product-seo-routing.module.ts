import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { SeoFormComponent } from "./seo-form/seo-form.component";

const routes: Routes = [
        { path: "", component: SeoFormComponent }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class ProductSeoRoutingModule {}
