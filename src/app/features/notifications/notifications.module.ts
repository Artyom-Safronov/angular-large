import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { RouterModule } from "@angular/router";
import { TranslateModule } from "@ngx-translate/core";
import { ButtonModule } from "primeng/button";
import { TableModule } from "primeng/table";
import { CardModule } from "primeng/card";
import { InputTextModule } from "primeng/inputtext";
import { DialogModule } from "primeng/dialog";
import { ToastModule } from "primeng/toast";
import { DropdownModule } from "primeng/dropdown";
import { PaginatorModule } from "primeng/paginator";
import { ProgressSpinnerModule } from "primeng/progressspinner";
import { TagModule } from "primeng/tag";
import { BadgeModule } from "primeng/badge";
import { MenuModule } from "primeng/menu";
import { ConfirmDialogModule } from "primeng/confirmdialog";
import { NotificationsRoutingModule } from "./notifications-routing.module";
import { NotificationsPageComponent } from "./notifications-page/notifications-page.component";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        ReactiveFormsModule,
        RouterModule,
        TranslateModule,
        ButtonModule,
        TableModule,
        CardModule,
        InputTextModule,
        DialogModule,
        ToastModule,
        DropdownModule,
        PaginatorModule,
        ProgressSpinnerModule,
        TagModule,
        BadgeModule,
        MenuModule,
        ConfirmDialogModule,
        NotificationsRoutingModule,
        NotificationsPageComponent,
    ],
    exports: [
        NotificationsPageComponent
    ]
})
export class NotificationsModule {}
