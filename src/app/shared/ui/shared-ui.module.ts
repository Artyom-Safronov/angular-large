import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { RouterModule } from "@angular/router";
import { TranslateModule } from "@ngx-translate/core";
import { ButtonModule } from "primeng/button";
import { TableModule } from "primeng/table";
import { CardModule } from "primeng/card";
import { InputTextModule } from "primeng/inputtext";
import { TagModule } from "primeng/tag";
import { BadgeModule } from "primeng/badge";
import { MenuModule } from "primeng/menu";
import { PaginatorModule } from "primeng/paginator";
import { ProgressSpinnerModule } from "primeng/progressspinner";
import { TooltipModule } from "primeng/tooltip";
import { PageHeaderComponent } from "./components/page-header/page-header.component";
import { DataTableComponent } from "./components/data-table/data-table.component";
import { SearchInputComponent } from "./components/search-input/search-input.component";
import { ConfirmDialogComponent } from "./components/confirm-dialog/confirm-dialog.component";
import { EmptyStateComponent } from "./components/empty-state/empty-state.component";
import { LoadingOverlayComponent } from "./components/loading-overlay/loading-overlay.component";
import { StatusBadgeComponent } from "./components/status-badge/status-badge.component";
import { ActionMenuComponent } from "./components/action-menu/action-menu.component";
import { BreadcrumbNavComponent } from "./components/breadcrumb-nav/breadcrumb-nav.component";
import { FileUploadComponent } from "./components/file-upload/file-upload.component";
import { DateDisplayComponent } from "./components/date-display/date-display.component";
import { CurrencyDisplayComponent } from "./components/currency-display/currency-display.component";
import { PaginationBarComponent } from "./components/pagination-bar/pagination-bar.component";
import { FilterToolbarComponent } from "./components/filter-toolbar/filter-toolbar.component";
import { DetailPanelComponent } from "./components/detail-panel/detail-panel.component";
import { FormFieldErrorComponent } from "./components/form-field-error/form-field-error.component";
import { AvatarDisplayComponent } from "./components/avatar-display/avatar-display.component";
import { CopyToClipboardComponent } from "./components/copy-to-clipboard/copy-to-clipboard.component";
import { ExpandablePanelComponent } from "./components/expandable-panel/expandable-panel.component";
import { InfoTooltipComponent } from "./components/info-tooltip/info-tooltip.component";

const COMPONENTS = [
    PageHeaderComponent,
    DataTableComponent,
    SearchInputComponent,
    ConfirmDialogComponent,
    EmptyStateComponent,
    LoadingOverlayComponent,
    StatusBadgeComponent,
    ActionMenuComponent,
    BreadcrumbNavComponent,
    FileUploadComponent,
    DateDisplayComponent,
    CurrencyDisplayComponent,
    PaginationBarComponent,
    FilterToolbarComponent,
    DetailPanelComponent,
    FormFieldErrorComponent,
    AvatarDisplayComponent,
    CopyToClipboardComponent,
    ExpandablePanelComponent,
    InfoTooltipComponent
];

@NgModule({
    imports: [
        CommonModule,
        RouterModule,
        TranslateModule,
        ButtonModule,
        TableModule,
        CardModule,
        InputTextModule,
        TagModule,
        BadgeModule,
        MenuModule,
        PaginatorModule,
        ProgressSpinnerModule,
        TooltipModule,
        ...COMPONENTS
    ],
    exports: COMPONENTS
})
export class SharedUiModule {}
