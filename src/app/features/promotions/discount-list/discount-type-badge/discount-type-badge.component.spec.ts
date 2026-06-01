import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { DiscountTypeBadgeComponent } from "./discount-type-badge.component";

describe("DiscountTypeBadgeComponent", () => {
    let component: DiscountTypeBadgeComponent;
    let fixture: ComponentFixture<DiscountTypeBadgeComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [DiscountTypeBadgeComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(DiscountTypeBadgeComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
