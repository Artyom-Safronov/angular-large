import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { SupportPageComponent } from "./support-page/support-page.component";

const routes: Routes = [
        { path: "", pathMatch: "full", component: SupportPageComponent },
        {
            path: "ticket-list",
            loadChildren: () => import("./ticket-list/ticket-list-routing.module").then(m => m.TicketListRoutingModule)
        },
        {
            path: "ticket-detail",
            loadChildren: () => import("./ticket-detail/ticket-detail-routing.module").then(m => m.TicketDetailRoutingModule)
        },
        {
            path: "ticket-create",
            loadChildren: () => import("./ticket-create/ticket-create-routing.module").then(m => m.TicketCreateRoutingModule)
        },
        {
            path: "knowledge-base",
            loadChildren: () => import("./knowledge-base/knowledge-base-routing.module").then(m => m.KnowledgeBaseRoutingModule)
        },
        {
            path: "kb-article",
            loadChildren: () => import("./kb-article/kb-article-routing.module").then(m => m.KbArticleRoutingModule)
        },
        {
            path: "kb-editor",
            loadChildren: () => import("./kb-editor/kb-editor-routing.module").then(m => m.KbEditorRoutingModule)
        },
        {
            path: "live-chat",
            loadChildren: () => import("./live-chat/live-chat-routing.module").then(m => m.LiveChatRoutingModule)
        }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class SupportRoutingModule {}
