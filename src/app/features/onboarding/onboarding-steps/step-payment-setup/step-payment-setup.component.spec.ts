import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { StepPaymentSetupComponent } from "./step-payment-setup.component";

describe("StepPaymentSetupComponent", () => {
    let component: StepPaymentSetupComponent;
    let fixture: ComponentFixture<StepPaymentSetupComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [StepPaymentSetupComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(StepPaymentSetupComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
