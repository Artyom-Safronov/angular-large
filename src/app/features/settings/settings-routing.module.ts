import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { SettingsPageComponent } from "./settings-page/settings-page.component";

const routes: Routes = [
        { path: "", pathMatch: "full", component: SettingsPageComponent },
        {
            path: "general-settings",
            loadChildren: () => import("./general-settings/general-settings-routing.module").then(m => m.GeneralSettingsRoutingModule)
        },
        {
            path: "store-settings",
            loadChildren: () => import("./store-settings/store-settings-routing.module").then(m => m.StoreSettingsRoutingModule)
        },
        {
            path: "payment-settings",
            loadChildren: () => import("./payment-settings/payment-settings-routing.module").then(m => m.PaymentSettingsRoutingModule)
        },
        {
            path: "shipping-settings",
            loadChildren: () => import("./shipping-settings/shipping-settings-routing.module").then(m => m.ShippingSettingsRoutingModule)
        },
        {
            path: "tax-settings",
            loadChildren: () => import("./tax-settings/tax-settings-routing.module").then(m => m.TaxSettingsRoutingModule)
        },
        {
            path: "email-settings",
            loadChildren: () => import("./email-settings/email-settings-routing.module").then(m => m.EmailSettingsRoutingModule)
        },
        {
            path: "api-keys",
            loadChildren: () => import("./api-keys/api-keys-routing.module").then(m => m.ApiKeysRoutingModule)
        },
        {
            path: "webhooks",
            loadChildren: () => import("./webhooks/webhooks-routing.module").then(m => m.WebhooksRoutingModule)
        },
        {
            path: "security-settings",
            loadChildren: () => import("./security-settings/security-settings-routing.module").then(m => m.SecuritySettingsRoutingModule)
        },
        {
            path: "backup",
            loadChildren: () => import("./backup/backup-routing.module").then(m => m.BackupRoutingModule)
        }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class SettingsRoutingModule {}
