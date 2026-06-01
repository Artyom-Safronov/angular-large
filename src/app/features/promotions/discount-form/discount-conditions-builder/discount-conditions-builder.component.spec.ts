import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { DiscountConditionsBuilderComponent } from "./discount-conditions-builder.component";

describe("DiscountConditionsBuilderComponent", () => {
    let component: DiscountConditionsBuilderComponent;
    let fixture: ComponentFixture<DiscountConditionsBuilderComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [DiscountConditionsBuilderComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(DiscountConditionsBuilderComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
