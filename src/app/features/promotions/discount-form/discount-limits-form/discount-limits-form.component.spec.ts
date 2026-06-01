import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { DiscountLimitsFormComponent } from "./discount-limits-form.component";

describe("DiscountLimitsFormComponent", () => {
    let component: DiscountLimitsFormComponent;
    let fixture: ComponentFixture<DiscountLimitsFormComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [DiscountLimitsFormComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(DiscountLimitsFormComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
