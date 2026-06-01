import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { WarehouseListComponent } from "./warehouse-list.component";

describe("WarehouseListComponent", () => {
    let component: WarehouseListComponent;
    let fixture: ComponentFixture<WarehouseListComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [WarehouseListComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(WarehouseListComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
