import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { PaymentFormComponent } from "./payment-form.component";

describe("PaymentFormComponent", () => {
    let component: PaymentFormComponent;
    let fixture: ComponentFixture<PaymentFormComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [PaymentFormComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(PaymentFormComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
