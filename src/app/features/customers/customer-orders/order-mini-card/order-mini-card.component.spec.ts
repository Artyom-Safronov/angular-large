import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { OrderMiniCardComponent } from "./order-mini-card.component";

describe("OrderMiniCardComponent", () => {
    let component: OrderMiniCardComponent;
    let fixture: ComponentFixture<OrderMiniCardComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [OrderMiniCardComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(OrderMiniCardComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
