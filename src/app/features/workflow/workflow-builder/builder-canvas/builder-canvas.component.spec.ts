import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { BuilderCanvasComponent } from "./builder-canvas.component";

describe("BuilderCanvasComponent", () => {
    let component: BuilderCanvasComponent;
    let fixture: ComponentFixture<BuilderCanvasComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [BuilderCanvasComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(BuilderCanvasComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
