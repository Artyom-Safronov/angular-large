import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { CouponRestrictionsFormComponent } from "./coupon-restrictions-form.component";

describe("CouponRestrictionsFormComponent", () => {
    let component: CouponRestrictionsFormComponent;
    let fixture: ComponentFixture<CouponRestrictionsFormComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [CouponRestrictionsFormComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(CouponRestrictionsFormComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
