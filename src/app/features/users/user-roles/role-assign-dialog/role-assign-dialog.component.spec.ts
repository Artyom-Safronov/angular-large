import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { RoleAssignDialogComponent } from "./role-assign-dialog.component";

describe("RoleAssignDialogComponent", () => {
    let component: RoleAssignDialogComponent;
    let fixture: ComponentFixture<RoleAssignDialogComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [RoleAssignDialogComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(RoleAssignDialogComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
