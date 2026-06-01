import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { PaymentListComponent } from "./payment-list.component";

describe("PaymentListComponent", () => {
    let component: PaymentListComponent;
    let fixture: ComponentFixture<PaymentListComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [PaymentListComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(PaymentListComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
