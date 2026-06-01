import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { PaymentTransactionsTableComponent } from "./payment-transactions-table.component";

describe("PaymentTransactionsTableComponent", () => {
    let component: PaymentTransactionsTableComponent;
    let fixture: ComponentFixture<PaymentTransactionsTableComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [PaymentTransactionsTableComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(PaymentTransactionsTableComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
