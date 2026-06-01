import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { RestoreConfirmDialogComponent } from "./restore-confirm-dialog.component";

describe("RestoreConfirmDialogComponent", () => {
    let component: RestoreConfirmDialogComponent;
    let fixture: ComponentFixture<RestoreConfirmDialogComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [RestoreConfirmDialogComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(RestoreConfirmDialogComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
