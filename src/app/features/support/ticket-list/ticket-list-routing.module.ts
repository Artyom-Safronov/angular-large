import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { TicketTableComponent } from "./ticket-table/ticket-table.component";

const routes: Routes = [
        { path: "", component: TicketTableComponent }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class TicketListRoutingModule {}
