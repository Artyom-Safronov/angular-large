import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { ReferralStatsCardComponent } from "./referral-stats-card.component";

describe("ReferralStatsCardComponent", () => {
    let component: ReferralStatsCardComponent;
    let fixture: ComponentFixture<ReferralStatsCardComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [ReferralStatsCardComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(ReferralStatsCardComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
