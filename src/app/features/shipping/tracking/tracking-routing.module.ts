import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { TrackingFormComponent } from "./tracking-form/tracking-form.component";

const routes: Routes = [
        { path: "", component: TrackingFormComponent }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class TrackingRoutingModule {}
