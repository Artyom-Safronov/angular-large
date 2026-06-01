import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { ExportOptionsPanelComponent } from "./export-options-panel.component";

describe("ExportOptionsPanelComponent", () => {
    let component: ExportOptionsPanelComponent;
    let fixture: ComponentFixture<ExportOptionsPanelComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [ExportOptionsPanelComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(ExportOptionsPanelComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
