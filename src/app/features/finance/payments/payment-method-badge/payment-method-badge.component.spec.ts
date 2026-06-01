import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { PaymentMethodBadgeComponent } from "./payment-method-badge.component";

describe("PaymentMethodBadgeComponent", () => {
    let component: PaymentMethodBadgeComponent;
    let fixture: ComponentFixture<PaymentMethodBadgeComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [PaymentMethodBadgeComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(PaymentMethodBadgeComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
