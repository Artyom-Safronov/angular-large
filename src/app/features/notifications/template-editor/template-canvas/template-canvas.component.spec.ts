import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { TemplateCanvasComponent } from "./template-canvas.component";

describe("TemplateCanvasComponent", () => {
    let component: TemplateCanvasComponent;
    let fixture: ComponentFixture<TemplateCanvasComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [TemplateCanvasComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(TemplateCanvasComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
