import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { ProfilePageComponent } from "./profile-page/profile-page.component";

const routes: Routes = [
        { path: "", pathMatch: "full", component: ProfilePageComponent },
        {
            path: "profile-settings",
            loadChildren: () => import("./profile-settings/profile-settings-routing.module").then(m => m.ProfileSettingsRoutingModule)
        },
        {
            path: "profile-preferences",
            loadChildren: () => import("./profile-preferences/profile-preferences-routing.module").then(m => m.ProfilePreferencesRoutingModule)
        },
        {
            path: "profile-notifications",
            loadChildren: () => import("./profile-notifications/profile-notifications-routing.module").then(m => m.ProfileNotificationsRoutingModule)
        },
        {
            path: "profile-security",
            loadChildren: () => import("./profile-security/profile-security-routing.module").then(m => m.ProfileSecurityRoutingModule)
        }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class ProfileRoutingModule {}
