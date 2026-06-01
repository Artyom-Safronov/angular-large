import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { GatewayTestPanelComponent } from "./gateway-test-panel.component";

describe("GatewayTestPanelComponent", () => {
    let component: GatewayTestPanelComponent;
    let fixture: ComponentFixture<GatewayTestPanelComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [GatewayTestPanelComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(GatewayTestPanelComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
