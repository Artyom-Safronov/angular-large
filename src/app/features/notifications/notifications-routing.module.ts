import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { NotificationsPageComponent } from "./notifications-page/notifications-page.component";

const routes: Routes = [
        { path: "", pathMatch: "full", component: NotificationsPageComponent },
        {
            path: "notification-list",
            loadChildren: () => import("./notification-list/notification-list-routing.module").then(m => m.NotificationListRoutingModule)
        },
        {
            path: "notification-settings",
            loadChildren: () => import("./notification-settings/notification-settings-routing.module").then(m => m.NotificationSettingsRoutingModule)
        },
        {
            path: "email-templates",
            loadChildren: () => import("./email-templates/email-templates-routing.module").then(m => m.EmailTemplatesRoutingModule)
        },
        {
            path: "template-editor",
            loadChildren: () => import("./template-editor/template-editor-routing.module").then(m => m.TemplateEditorRoutingModule)
        },
        {
            path: "push-notifications",
            loadChildren: () => import("./push-notifications/push-notifications-routing.module").then(m => m.PushNotificationsRoutingModule)
        },
        {
            path: "sms-notifications",
            loadChildren: () => import("./sms-notifications/sms-notifications-routing.module").then(m => m.SmsNotificationsRoutingModule)
        }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class NotificationsRoutingModule {}
