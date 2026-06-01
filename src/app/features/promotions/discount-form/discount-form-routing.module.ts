import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { DiscountBasicFormComponent } from "./discount-basic-form/discount-basic-form.component";

const routes: Routes = [
        { path: "", component: DiscountBasicFormComponent }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class DiscountFormRoutingModule {}
