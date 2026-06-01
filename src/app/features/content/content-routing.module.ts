import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { ContentPageComponent } from "./content-page/content-page.component";

const routes: Routes = [
        { path: "", pathMatch: "full", component: ContentPageComponent },
        {
            path: "pages",
            loadChildren: () => import("./pages/pages-routing.module").then(m => m.PagesRoutingModule)
        },
        {
            path: "page-editor",
            loadChildren: () => import("./page-editor/page-editor-routing.module").then(m => m.PageEditorRoutingModule)
        },
        {
            path: "blog",
            loadChildren: () => import("./blog/blog-routing.module").then(m => m.BlogRoutingModule)
        },
        {
            path: "blog-editor",
            loadChildren: () => import("./blog-editor/blog-editor-routing.module").then(m => m.BlogEditorRoutingModule)
        },
        {
            path: "banners",
            loadChildren: () => import("./banners/banners-routing.module").then(m => m.BannersRoutingModule)
        },
        {
            path: "menu",
            loadChildren: () => import("./menu/menu-routing.module").then(m => m.MenuRoutingModule)
        },
        {
            path: "testimonials",
            loadChildren: () => import("./testimonials/testimonials-routing.module").then(m => m.TestimonialsRoutingModule)
        },
        {
            path: "faq",
            loadChildren: () => import("./faq/faq-routing.module").then(m => m.FaqRoutingModule)
        },
        {
            path: "seo-tools",
            loadChildren: () => import("./seo-tools/seo-tools-routing.module").then(m => m.SeoToolsRoutingModule)
        },
        {
            path: "translations",
            loadChildren: () => import("./translations/translations-routing.module").then(m => m.TranslationsRoutingModule)
        }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class ContentRoutingModule {}
