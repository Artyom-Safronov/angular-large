import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { CouponBasicFormComponent } from "./coupon-basic-form.component";

describe("CouponBasicFormComponent", () => {
    let component: CouponBasicFormComponent;
    let fixture: ComponentFixture<CouponBasicFormComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [CouponBasicFormComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(CouponBasicFormComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
