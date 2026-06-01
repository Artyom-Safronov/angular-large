import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { LocalizationFormComponent } from "./localization-form.component";

describe("LocalizationFormComponent", () => {
    let component: LocalizationFormComponent;
    let fixture: ComponentFixture<LocalizationFormComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [LocalizationFormComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(LocalizationFormComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
