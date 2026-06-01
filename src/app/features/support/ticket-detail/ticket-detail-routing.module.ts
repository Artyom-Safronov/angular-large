import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { TicketHeaderComponent } from "./ticket-header/ticket-header.component";

const routes: Routes = [
        { path: "", component: TicketHeaderComponent }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class TicketDetailRoutingModule {}
