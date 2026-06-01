import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { NotificationTableComponent } from "./notification-table/notification-table.component";

const routes: Routes = [
        { path: "", component: NotificationTableComponent }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class NotificationListRoutingModule {}
