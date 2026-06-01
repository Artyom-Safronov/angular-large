import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { DeliveryStatsCardComponent } from "./delivery-stats-card.component";

describe("DeliveryStatsCardComponent", () => {
    let component: DeliveryStatsCardComponent;
    let fixture: ComponentFixture<DeliveryStatsCardComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [DeliveryStatsCardComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(DeliveryStatsCardComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
