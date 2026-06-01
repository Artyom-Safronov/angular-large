import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { MediaGridComponent } from "./media-grid/media-grid.component";

const routes: Routes = [
        { path: "", component: MediaGridComponent }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class MediaLibraryRoutingModule {}
