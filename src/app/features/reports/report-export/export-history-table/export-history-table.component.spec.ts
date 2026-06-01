import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { ExportHistoryTableComponent } from "./export-history-table.component";

describe("ExportHistoryTableComponent", () => {
    let component: ExportHistoryTableComponent;
    let fixture: ComponentFixture<ExportHistoryTableComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [ExportHistoryTableComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(ExportHistoryTableComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
