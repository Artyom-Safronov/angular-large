import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { OrderTotalsPanelComponent } from "./order-totals-panel.component";

describe("OrderTotalsPanelComponent", () => {
    let component: OrderTotalsPanelComponent;
    let fixture: ComponentFixture<OrderTotalsPanelComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [OrderTotalsPanelComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(OrderTotalsPanelComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
