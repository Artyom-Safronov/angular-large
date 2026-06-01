import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { OrderTimelineComponent } from "./order-timeline.component";

describe("OrderTimelineComponent", () => {
    let component: OrderTimelineComponent;
    let fixture: ComponentFixture<OrderTimelineComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [OrderTimelineComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(OrderTimelineComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
