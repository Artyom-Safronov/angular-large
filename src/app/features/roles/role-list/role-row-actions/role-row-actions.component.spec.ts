import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { RoleRowActionsComponent } from "./role-row-actions.component";

describe("RoleRowActionsComponent", () => {
    let component: RoleRowActionsComponent;
    let fixture: ComponentFixture<RoleRowActionsComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [RoleRowActionsComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(RoleRowActionsComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
