import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { MediaPageComponent } from "./media-page/media-page.component";

const routes: Routes = [
        { path: "", pathMatch: "full", component: MediaPageComponent },
        {
            path: "media-library",
            loadChildren: () => import("./media-library/media-library-routing.module").then(m => m.MediaLibraryRoutingModule)
        },
        {
            path: "media-upload",
            loadChildren: () => import("./media-upload/media-upload-routing.module").then(m => m.MediaUploadRoutingModule)
        },
        {
            path: "media-gallery",
            loadChildren: () => import("./media-gallery/media-gallery-routing.module").then(m => m.MediaGalleryRoutingModule)
        },
        {
            path: "image-editor",
            loadChildren: () => import("./image-editor/image-editor-routing.module").then(m => m.ImageEditorRoutingModule)
        }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class MediaRoutingModule {}
