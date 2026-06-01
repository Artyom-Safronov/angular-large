import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { GroupAssignPanelComponent } from "./group-assign-panel.component";

describe("GroupAssignPanelComponent", () => {
    let component: GroupAssignPanelComponent;
    let fixture: ComponentFixture<GroupAssignPanelComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [GroupAssignPanelComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(GroupAssignPanelComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
