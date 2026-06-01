import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { PaymentActionsPanelComponent } from "./payment-actions-panel.component";

describe("PaymentActionsPanelComponent", () => {
    let component: PaymentActionsPanelComponent;
    let fixture: ComponentFixture<PaymentActionsPanelComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [PaymentActionsPanelComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(PaymentActionsPanelComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
