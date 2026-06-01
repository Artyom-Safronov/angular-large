import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { WorkflowPageComponent } from "./workflow-page/workflow-page.component";

const routes: Routes = [
    { path: "", pathMatch: "full", component: WorkflowPageComponent },
    {
        path: "workflow-list",
        loadChildren: () =>
            import("./workflow-list/workflow-list-routing.module").then(
                m => m.WorkflowListRoutingModule
            )
    },
    {
        path: "workflow-builder",
        loadChildren: () =>
            import("./workflow-builder/workflow-builder-routing.module").then(
                m => m.WorkflowBuilderRoutingModule
            )
    },
    {
        path: "approvals",
        loadChildren: () =>
            import("./approvals/approvals-routing.module").then(
                m => m.ApprovalsRoutingModule
            )
    }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class WorkflowRoutingModule {}
