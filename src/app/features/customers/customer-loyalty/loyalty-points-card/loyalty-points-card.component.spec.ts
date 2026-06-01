import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { LoyaltyPointsCardComponent } from "./loyalty-points-card.component";

describe("LoyaltyPointsCardComponent", () => {
    let component: LoyaltyPointsCardComponent;
    let fixture: ComponentFixture<LoyaltyPointsCardComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [LoyaltyPointsCardComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(LoyaltyPointsCardComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
