import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { WorkflowTableComponent } from "./workflow-table/workflow-table.component";

const routes: Routes = [
        { path: "", component: WorkflowTableComponent }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class WorkflowListRoutingModule {}
