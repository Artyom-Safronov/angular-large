import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { VendorInfoCardComponent } from "./vendor-info-card.component";

describe("VendorInfoCardComponent", () => {
    let component: VendorInfoCardComponent;
    let fixture: ComponentFixture<VendorInfoCardComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [VendorInfoCardComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(VendorInfoCardComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
