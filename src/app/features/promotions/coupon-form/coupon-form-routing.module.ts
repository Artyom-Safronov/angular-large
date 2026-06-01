import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { CouponBasicFormComponent } from "./coupon-basic-form/coupon-basic-form.component";

const routes: Routes = [
        { path: "", component: CouponBasicFormComponent }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class CouponFormRoutingModule {}
