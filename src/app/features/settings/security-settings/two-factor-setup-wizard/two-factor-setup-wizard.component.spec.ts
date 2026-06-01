import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { TwoFactorSetupWizardComponent } from "./two-factor-setup-wizard.component";

describe("TwoFactorSetupWizardComponent", () => {
    let component: TwoFactorSetupWizardComponent;
    let fixture: ComponentFixture<TwoFactorSetupWizardComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [TwoFactorSetupWizardComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(TwoFactorSetupWizardComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
