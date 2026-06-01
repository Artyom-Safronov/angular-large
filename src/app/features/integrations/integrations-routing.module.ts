import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { IntegrationsPageComponent } from "./integrations-page/integrations-page.component";

const routes: Routes = [
        { path: "", pathMatch: "full", component: IntegrationsPageComponent },
        {
            path: "integration-list",
            loadChildren: () => import("./integration-list/integration-list-routing.module").then(m => m.IntegrationListRoutingModule)
        },
        {
            path: "payment-gateways",
            loadChildren: () => import("./payment-gateways/payment-gateways-routing.module").then(m => m.PaymentGatewaysRoutingModule)
        },
        {
            path: "shipping-providers",
            loadChildren: () => import("./shipping-providers/shipping-providers-routing.module").then(m => m.ShippingProvidersRoutingModule)
        },
        {
            path: "social-integrations",
            loadChildren: () => import("./social-integrations/social-integrations-routing.module").then(m => m.SocialIntegrationsRoutingModule)
        }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class IntegrationsRoutingModule {}
