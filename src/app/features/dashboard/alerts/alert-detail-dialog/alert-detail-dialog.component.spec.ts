import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { AlertDetailDialogComponent } from "./alert-detail-dialog.component";

describe("AlertDetailDialogComponent", () => {
    let component: AlertDetailDialogComponent;
    let fixture: ComponentFixture<AlertDetailDialogComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [AlertDetailDialogComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(AlertDetailDialogComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
