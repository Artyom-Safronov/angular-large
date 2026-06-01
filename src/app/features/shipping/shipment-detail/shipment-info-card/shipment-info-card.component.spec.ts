import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { ShipmentInfoCardComponent } from "./shipment-info-card.component";

describe("ShipmentInfoCardComponent", () => {
    let component: ShipmentInfoCardComponent;
    let fixture: ComponentFixture<ShipmentInfoCardComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [ShipmentInfoCardComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(ShipmentInfoCardComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
