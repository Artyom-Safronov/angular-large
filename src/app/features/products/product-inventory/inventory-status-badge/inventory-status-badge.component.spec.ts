import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { InventoryStatusBadgeComponent } from "./inventory-status-badge.component";

describe("InventoryStatusBadgeComponent", () => {
    let component: InventoryStatusBadgeComponent;
    let fixture: ComponentFixture<InventoryStatusBadgeComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [InventoryStatusBadgeComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(InventoryStatusBadgeComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
