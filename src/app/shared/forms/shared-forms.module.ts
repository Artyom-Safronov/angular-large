import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { TranslateModule } from "@ngx-translate/core";
import { AutoCompleteModule } from "primeng/autocomplete";
import { CalendarModule } from "primeng/calendar";
import { MultiSelectModule } from "primeng/multiselect";
import { FileUploadModule } from "primeng/fileupload";
import { EditorModule } from "primeng/editor";
import { CardModule } from "primeng/card";
import { AutocompleteFieldComponent } from "./components/autocomplete-field/autocomplete-field.component";
import { RichTextEditorComponent } from "./components/rich-text-editor/rich-text-editor.component";
import { DateRangePickerComponent } from "./components/date-range-picker/date-range-picker.component";
import { MultiSelectFieldComponent } from "./components/multi-select-field/multi-select-field.component";
import { ImageUploadFieldComponent } from "./components/image-upload-field/image-upload-field.component";

const COMPONENTS = [
    AutocompleteFieldComponent,
    RichTextEditorComponent,
    DateRangePickerComponent,
    MultiSelectFieldComponent,
    ImageUploadFieldComponent
];

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        ReactiveFormsModule,
        TranslateModule,
        AutoCompleteModule,
        CalendarModule,
        MultiSelectModule,
        FileUploadModule,
        EditorModule,
        CardModule,
        ...COMPONENTS
    ],
    exports: COMPONENTS
})
export class SharedFormsModule {}
