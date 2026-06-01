import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { AuditPageComponent } from "./audit-page/audit-page.component";

const routes: Routes = [
        { path: "", pathMatch: "full", component: AuditPageComponent },
        {
            path: "audit-log",
            loadChildren: () => import("./audit-log/audit-log-routing.module").then(m => m.AuditLogRoutingModule)
        },
        {
            path: "change-history",
            loadChildren: () => import("./change-history/change-history-routing.module").then(m => m.ChangeHistoryRoutingModule)
        }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class AuditRoutingModule {}
