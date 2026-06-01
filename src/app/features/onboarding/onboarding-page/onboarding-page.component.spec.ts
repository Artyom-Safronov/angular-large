import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { OnboardingPageComponent } from "./onboarding-page.component";

describe("OnboardingPageComponent", () => {
    let component: OnboardingPageComponent;
    let fixture: ComponentFixture<OnboardingPageComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [OnboardingPageComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(OnboardingPageComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
