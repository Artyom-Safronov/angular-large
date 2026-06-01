import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { CouponFiltersComponent } from "./coupon-filters.component";

describe("CouponFiltersComponent", () => {
    let component: CouponFiltersComponent;
    let fixture: ComponentFixture<CouponFiltersComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [CouponFiltersComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(CouponFiltersComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
