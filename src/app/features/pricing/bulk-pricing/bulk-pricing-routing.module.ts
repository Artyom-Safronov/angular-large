import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { BulkUploadZoneComponent } from "./bulk-upload-zone/bulk-upload-zone.component";

const routes: Routes = [
        { path: "", component: BulkUploadZoneComponent }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class BulkPricingRoutingModule {}
