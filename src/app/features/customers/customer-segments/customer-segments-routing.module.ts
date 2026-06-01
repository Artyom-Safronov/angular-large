import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { SegmentsListComponent } from "./segments-list/segments-list.component";

const routes: Routes = [
        { path: "", component: SegmentsListComponent }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class CustomerSegmentsRoutingModule {}
