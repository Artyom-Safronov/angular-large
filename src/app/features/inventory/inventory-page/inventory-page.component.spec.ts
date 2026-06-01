import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { InventoryPageComponent } from "./inventory-page.component";

describe("InventoryPageComponent", () => {
    let component: InventoryPageComponent;
    let fixture: ComponentFixture<InventoryPageComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [InventoryPageComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(InventoryPageComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
