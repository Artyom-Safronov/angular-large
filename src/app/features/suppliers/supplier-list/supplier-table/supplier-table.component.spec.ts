import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { SupplierTableComponent } from "./supplier-table.component";

describe("SupplierTableComponent", () => {
    let component: SupplierTableComponent;
    let fixture: ComponentFixture<SupplierTableComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [SupplierTableComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(SupplierTableComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
