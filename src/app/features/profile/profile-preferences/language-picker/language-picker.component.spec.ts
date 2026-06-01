import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { LanguagePickerComponent } from "./language-picker.component";

describe("LanguagePickerComponent", () => {
    let component: LanguagePickerComponent;
    let fixture: ComponentFixture<LanguagePickerComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [LanguagePickerComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(LanguagePickerComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
