import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { HistoryDiffViewerComponent } from "./history-diff-viewer.component";

describe("HistoryDiffViewerComponent", () => {
    let component: HistoryDiffViewerComponent;
    let fixture: ComponentFixture<HistoryDiffViewerComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [HistoryDiffViewerComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(HistoryDiffViewerComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
