import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { AuditDetailDialogComponent } from "./audit-detail-dialog.component";

describe("AuditDetailDialogComponent", () => {
    let component: AuditDetailDialogComponent;
    let fixture: ComponentFixture<AuditDetailDialogComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [AuditDetailDialogComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(AuditDetailDialogComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
