import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { AttributeGroupsListComponent } from "./attribute-groups-list/attribute-groups-list.component";

const routes: Routes = [
        { path: "", component: AttributeGroupsListComponent }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class CategoryAttributesRoutingModule {}
