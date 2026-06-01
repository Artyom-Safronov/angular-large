import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { HistoryRestoreDialogComponent } from "./history-restore-dialog.component";

describe("HistoryRestoreDialogComponent", () => {
    let component: HistoryRestoreDialogComponent;
    let fixture: ComponentFixture<HistoryRestoreDialogComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [HistoryRestoreDialogComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(HistoryRestoreDialogComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
