import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { OrderItemAddFormComponent } from "./order-item-add-form.component";

describe("OrderItemAddFormComponent", () => {
    let component: OrderItemAddFormComponent;
    let fixture: ComponentFixture<OrderItemAddFormComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [OrderItemAddFormComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(OrderItemAddFormComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
