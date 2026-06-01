import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { OrdersPageComponent } from "./orders-page.component";

describe("OrdersPageComponent", () => {
    let component: OrdersPageComponent;
    let fixture: ComponentFixture<OrdersPageComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [OrdersPageComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(OrdersPageComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
