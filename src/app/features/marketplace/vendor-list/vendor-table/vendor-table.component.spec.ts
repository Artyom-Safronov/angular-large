import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { VendorTableComponent } from "./vendor-table.component";

describe("VendorTableComponent", () => {
    let component: VendorTableComponent;
    let fixture: ComponentFixture<VendorTableComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [VendorTableComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(VendorTableComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
