import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { SeoSettingsFormComponent } from "./seo-settings-form.component";

describe("SeoSettingsFormComponent", () => {
    let component: SeoSettingsFormComponent;
    let fixture: ComponentFixture<SeoSettingsFormComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [SeoSettingsFormComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(SeoSettingsFormComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
