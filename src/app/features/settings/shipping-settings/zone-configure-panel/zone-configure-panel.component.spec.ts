import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { ZoneConfigurePanelComponent } from "./zone-configure-panel.component";

describe("ZoneConfigurePanelComponent", () => {
    let component: ZoneConfigurePanelComponent;
    let fixture: ComponentFixture<ZoneConfigurePanelComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [ZoneConfigurePanelComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(ZoneConfigurePanelComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
