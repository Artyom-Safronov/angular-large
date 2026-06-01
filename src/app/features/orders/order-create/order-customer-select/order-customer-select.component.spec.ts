import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { OrderCustomerSelectComponent } from "./order-customer-select.component";

describe("OrderCustomerSelectComponent", () => {
    let component: OrderCustomerSelectComponent;
    let fixture: ComponentFixture<OrderCustomerSelectComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [OrderCustomerSelectComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(OrderCustomerSelectComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
