import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { QuickActionsBarComponent } from "./quick-actions-bar/quick-actions-bar.component";

const routes: Routes = [
        { path: "", component: QuickActionsBarComponent }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class QuickActionsRoutingModule {}
