import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { OrderFiltersComponent } from "./order-filters.component";

describe("OrderFiltersComponent", () => {
    let component: OrderFiltersComponent;
    let fixture: ComponentFixture<OrderFiltersComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [OrderFiltersComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(OrderFiltersComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
