import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { ImportResultsTableComponent } from "./import-results-table.component";

describe("ImportResultsTableComponent", () => {
    let component: ImportResultsTableComponent;
    let fixture: ComponentFixture<ImportResultsTableComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [ImportResultsTableComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(ImportResultsTableComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
