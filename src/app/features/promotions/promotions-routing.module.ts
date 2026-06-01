import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { PromotionsPageComponent } from "./promotions-page/promotions-page.component";

const routes: Routes = [
        { path: "", pathMatch: "full", component: PromotionsPageComponent },
        {
            path: "discount-list",
            loadChildren: () => import("./discount-list/discount-list-routing.module").then(m => m.DiscountListRoutingModule)
        },
        {
            path: "discount-form",
            loadChildren: () => import("./discount-form/discount-form-routing.module").then(m => m.DiscountFormRoutingModule)
        },
        {
            path: "coupon-list",
            loadChildren: () => import("./coupon-list/coupon-list-routing.module").then(m => m.CouponListRoutingModule)
        },
        {
            path: "coupon-form",
            loadChildren: () => import("./coupon-form/coupon-form-routing.module").then(m => m.CouponFormRoutingModule)
        },
        {
            path: "vouchers",
            loadChildren: () => import("./vouchers/vouchers-routing.module").then(m => m.VouchersRoutingModule)
        },
        {
            path: "flash-sales",
            loadChildren: () => import("./flash-sales/flash-sales-routing.module").then(m => m.FlashSalesRoutingModule)
        },
        {
            path: "bundles",
            loadChildren: () => import("./bundles/bundles-routing.module").then(m => m.BundlesRoutingModule)
        },
        {
            path: "loyalty-programs",
            loadChildren: () => import("./loyalty-programs/loyalty-programs-routing.module").then(m => m.LoyaltyProgramsRoutingModule)
        },
        {
            path: "referrals",
            loadChildren: () => import("./referrals/referrals-routing.module").then(m => m.ReferralsRoutingModule)
        }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class PromotionsRoutingModule {}
