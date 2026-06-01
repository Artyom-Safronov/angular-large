import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { PushListComponent } from "./push-list/push-list.component";

const routes: Routes = [
        { path: "", component: PushListComponent }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class PushNotificationsRoutingModule {}
