import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { ProviderTestPanelComponent } from "./provider-test-panel.component";

describe("ProviderTestPanelComponent", () => {
    let component: ProviderTestPanelComponent;
    let fixture: ComponentFixture<ProviderTestPanelComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [ProviderTestPanelComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(ProviderTestPanelComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
