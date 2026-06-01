import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { ImportPreviewTableComponent } from "./import-preview-table.component";

describe("ImportPreviewTableComponent", () => {
    let component: ImportPreviewTableComponent;
    let fixture: ComponentFixture<ImportPreviewTableComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [ImportPreviewTableComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(ImportPreviewTableComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
