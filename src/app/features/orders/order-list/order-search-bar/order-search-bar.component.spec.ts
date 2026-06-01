import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { OrderSearchBarComponent } from "./order-search-bar.component";

describe("OrderSearchBarComponent", () => {
    let component: OrderSearchBarComponent;
    let fixture: ComponentFixture<OrderSearchBarComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [OrderSearchBarComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(OrderSearchBarComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
