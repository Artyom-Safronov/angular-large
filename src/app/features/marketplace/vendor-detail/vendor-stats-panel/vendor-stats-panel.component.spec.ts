import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { VendorStatsPanelComponent } from "./vendor-stats-panel.component";

describe("VendorStatsPanelComponent", () => {
    let component: VendorStatsPanelComponent;
    let fixture: ComponentFixture<VendorStatsPanelComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [VendorStatsPanelComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(VendorStatsPanelComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
