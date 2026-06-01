import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { WarehouseFormComponent } from "./warehouse-form.component";

describe("WarehouseFormComponent", () => {
    let component: WarehouseFormComponent;
    let fixture: ComponentFixture<WarehouseFormComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [WarehouseFormComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(WarehouseFormComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
