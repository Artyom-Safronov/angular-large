import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { ProductsPageComponent } from "./products-page/products-page.component";

const routes: Routes = [
        { path: "", pathMatch: "full", component: ProductsPageComponent },
        {
            path: "product-list",
            loadChildren: () => import("./product-list/product-list-routing.module").then(m => m.ProductListRoutingModule)
        },
        {
            path: "product-detail",
            loadChildren: () => import("./product-detail/product-detail-routing.module").then(m => m.ProductDetailRoutingModule)
        },
        {
            path: "product-form",
            loadChildren: () => import("./product-form/product-form-routing.module").then(m => m.ProductFormRoutingModule)
        },
        {
            path: "product-variants",
            loadChildren: () => import("./product-variants/product-variants-routing.module").then(m => m.ProductVariantsRoutingModule)
        },
        {
            path: "product-images",
            loadChildren: () => import("./product-images/product-images-routing.module").then(m => m.ProductImagesRoutingModule)
        },
        {
            path: "product-pricing",
            loadChildren: () => import("./product-pricing/product-pricing-routing.module").then(m => m.ProductPricingRoutingModule)
        },
        {
            path: "product-inventory",
            loadChildren: () => import("./product-inventory/product-inventory-routing.module").then(m => m.ProductInventoryRoutingModule)
        },
        {
            path: "product-attributes",
            loadChildren: () => import("./product-attributes/product-attributes-routing.module").then(m => m.ProductAttributesRoutingModule)
        },
        {
            path: "product-related",
            loadChildren: () => import("./product-related/product-related-routing.module").then(m => m.ProductRelatedRoutingModule)
        },
        {
            path: "product-reviews",
            loadChildren: () => import("./product-reviews/product-reviews-routing.module").then(m => m.ProductReviewsRoutingModule)
        },
        {
            path: "product-seo",
            loadChildren: () => import("./product-seo/product-seo-routing.module").then(m => m.ProductSeoRoutingModule)
        }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class ProductsRoutingModule {}
