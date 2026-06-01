import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { ProductPerformanceTableComponent } from "./product-performance-table/product-performance-table.component";

const routes: Routes = [
        { path: "", component: ProductPerformanceTableComponent }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class ProductAnalyticsRoutingModule {}
