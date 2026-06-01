import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { CouponCodeBadgeComponent } from "./coupon-code-badge.component";

describe("CouponCodeBadgeComponent", () => {
    let component: CouponCodeBadgeComponent;
    let fixture: ComponentFixture<CouponCodeBadgeComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [CouponCodeBadgeComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(CouponCodeBadgeComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
