import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { UploadDropzoneComponent } from "./upload-dropzone/upload-dropzone.component";

const routes: Routes = [
        { path: "", component: UploadDropzoneComponent }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class MediaUploadRoutingModule {}
