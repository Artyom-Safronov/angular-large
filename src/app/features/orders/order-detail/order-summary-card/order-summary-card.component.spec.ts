import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { OrderSummaryCardComponent } from "./order-summary-card.component";

describe("OrderSummaryCardComponent", () => {
    let component: OrderSummaryCardComponent;
    let fixture: ComponentFixture<OrderSummaryCardComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [OrderSummaryCardComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(OrderSummaryCardComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
