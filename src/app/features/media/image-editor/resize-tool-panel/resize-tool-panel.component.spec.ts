import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { ResizeToolPanelComponent } from "./resize-tool-panel.component";

describe("ResizeToolPanelComponent", () => {
    let component: ResizeToolPanelComponent;
    let fixture: ComponentFixture<ResizeToolPanelComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [ResizeToolPanelComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(ResizeToolPanelComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
