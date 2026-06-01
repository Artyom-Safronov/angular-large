import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { CropToolComponent } from "./crop-tool/crop-tool.component";

const routes: Routes = [
        { path: "", component: CropToolComponent }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class ImageEditorRoutingModule {}
