import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { TranslationEditorComponent } from "./translation-editor.component";

describe("TranslationEditorComponent", () => {
    let component: TranslationEditorComponent;
    let fixture: ComponentFixture<TranslationEditorComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [TranslationEditorComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(TranslationEditorComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
