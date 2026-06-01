import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { RouterModule } from "@angular/router";
import { TranslateModule } from "@ngx-translate/core";
import { SharedUiModule } from "./ui/shared-ui.module";
import { SharedFormsModule } from "./forms/shared-forms.module";
import { SharedLayoutModule } from "./layout/shared-layout.module";
import { TruncatePipe } from "./pipes/truncate.pipe";
import { SafeHtmlPipe } from "./pipes/safe-html.pipe";
import { MomentFormatPipe } from "./pipes/moment-format.pipe";
import { ClickOutsideDirective } from "./directives/click-outside.directive";
import { HasPermissionDirective } from "./directives/has-permission.directive";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        ReactiveFormsModule,
        RouterModule,
        TranslateModule,
        SharedUiModule,
        SharedFormsModule,
        SharedLayoutModule,
        TruncatePipe,
        SafeHtmlPipe,
        MomentFormatPipe,
        ClickOutsideDirective,
        HasPermissionDirective
    ],
    exports: [
        CommonModule,
        FormsModule,
        ReactiveFormsModule,
        RouterModule,
        TranslateModule,
        SharedUiModule,
        SharedFormsModule,
        SharedLayoutModule,
        TruncatePipe,
        SafeHtmlPipe,
        MomentFormatPipe,
        ClickOutsideDirective,
        HasPermissionDirective
    ]
})
export class SharedModule {}
