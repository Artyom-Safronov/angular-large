import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { CustomerBasicFormComponent } from "./customer-basic-form/customer-basic-form.component";

const routes: Routes = [
        { path: "", component: CustomerBasicFormComponent }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class CustomerFormRoutingModule {}
