import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { TreeActionsMenuComponent } from "./tree-actions-menu.component";

describe("TreeActionsMenuComponent", () => {
    let component: TreeActionsMenuComponent;
    let fixture: ComponentFixture<TreeActionsMenuComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [TreeActionsMenuComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(TreeActionsMenuComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
