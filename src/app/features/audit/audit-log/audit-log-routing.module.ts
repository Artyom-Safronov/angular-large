import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { AuditTableComponent } from "./audit-table/audit-table.component";

const routes: Routes = [
        { path: "", component: AuditTableComponent }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class AuditLogRoutingModule {}
