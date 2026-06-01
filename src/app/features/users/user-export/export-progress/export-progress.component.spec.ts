import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { ExportProgressComponent } from "./export-progress.component";

describe("ExportProgressComponent", () => {
    let component: ExportProgressComponent;
    let fixture: ComponentFixture<ExportProgressComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [ExportProgressComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(ExportProgressComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
