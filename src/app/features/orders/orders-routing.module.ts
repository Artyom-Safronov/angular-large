import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { OrdersPageComponent } from "./orders-page/orders-page.component";

const routes: Routes = [
        { path: "", pathMatch: "full", component: OrdersPageComponent },
        {
            path: "order-list",
            loadChildren: () => import("./order-list/order-list-routing.module").then(m => m.OrderListRoutingModule)
        },
        {
            path: "order-detail",
            loadChildren: () => import("./order-detail/order-detail-routing.module").then(m => m.OrderDetailRoutingModule)
        },
        {
            path: "order-create",
            loadChildren: () => import("./order-create/order-create-routing.module").then(m => m.OrderCreateRoutingModule)
        },
        {
            path: "order-status",
            loadChildren: () => import("./order-status/order-status-routing.module").then(m => m.OrderStatusRoutingModule)
        },
        {
            path: "order-payment",
            loadChildren: () => import("./order-payment/order-payment-routing.module").then(m => m.OrderPaymentRoutingModule)
        },
        {
            path: "order-shipping",
            loadChildren: () => import("./order-shipping/order-shipping-routing.module").then(m => m.OrderShippingRoutingModule)
        },
        {
            path: "order-refund",
            loadChildren: () => import("./order-refund/order-refund-routing.module").then(m => m.OrderRefundRoutingModule)
        },
        {
            path: "order-notes",
            loadChildren: () => import("./order-notes/order-notes-routing.module").then(m => m.OrderNotesRoutingModule)
        },
        {
            path: "order-history",
            loadChildren: () => import("./order-history/order-history-routing.module").then(m => m.OrderHistoryRoutingModule)
        }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class OrdersRoutingModule {}
