import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { WarehouseCardComponent } from "./warehouse-card.component";

describe("WarehouseCardComponent", () => {
    let component: WarehouseCardComponent;
    let fixture: ComponentFixture<WarehouseCardComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [WarehouseCardComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(WarehouseCardComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
