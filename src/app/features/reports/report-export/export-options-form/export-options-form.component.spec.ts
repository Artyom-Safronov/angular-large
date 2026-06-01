import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { ExportOptionsFormComponent } from "./export-options-form.component";

describe("ExportOptionsFormComponent", () => {
    let component: ExportOptionsFormComponent;
    let fixture: ComponentFixture<ExportOptionsFormComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [ExportOptionsFormComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(ExportOptionsFormComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
