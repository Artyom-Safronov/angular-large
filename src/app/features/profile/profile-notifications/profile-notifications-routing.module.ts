import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { NotificationPrefsFormComponent } from "./notification-prefs-form/notification-prefs-form.component";

const routes: Routes = [
        { path: "", component: NotificationPrefsFormComponent }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class ProfileNotificationsRoutingModule {}
