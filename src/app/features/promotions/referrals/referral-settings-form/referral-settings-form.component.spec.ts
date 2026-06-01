import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { ReferralSettingsFormComponent } from "./referral-settings-form.component";

describe("ReferralSettingsFormComponent", () => {
    let component: ReferralSettingsFormComponent;
    let fixture: ComponentFixture<ReferralSettingsFormComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [ReferralSettingsFormComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(ReferralSettingsFormComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
