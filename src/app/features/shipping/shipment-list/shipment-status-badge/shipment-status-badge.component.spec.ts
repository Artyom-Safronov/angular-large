import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { ShipmentStatusBadgeComponent } from "./shipment-status-badge.component";

describe("ShipmentStatusBadgeComponent", () => {
    let component: ShipmentStatusBadgeComponent;
    let fixture: ComponentFixture<ShipmentStatusBadgeComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [ShipmentStatusBadgeComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(ShipmentStatusBadgeComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
