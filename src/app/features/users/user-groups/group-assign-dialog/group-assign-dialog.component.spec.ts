import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { GroupAssignDialogComponent } from "./group-assign-dialog.component";

describe("GroupAssignDialogComponent", () => {
    let component: GroupAssignDialogComponent;
    let fixture: ComponentFixture<GroupAssignDialogComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [GroupAssignDialogComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(GroupAssignDialogComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
