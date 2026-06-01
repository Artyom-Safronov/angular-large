import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { StepPalettePanelComponent } from "./step-palette-panel.component";

describe("StepPalettePanelComponent", () => {
    let component: StepPalettePanelComponent;
    let fixture: ComponentFixture<StepPalettePanelComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [StepPalettePanelComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(StepPalettePanelComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
