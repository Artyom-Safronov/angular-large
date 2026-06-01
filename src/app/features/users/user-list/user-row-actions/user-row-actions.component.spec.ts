import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { UserRowActionsComponent } from "./user-row-actions.component";

describe("UserRowActionsComponent", () => {
    let component: UserRowActionsComponent;
    let fixture: ComponentFixture<UserRowActionsComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [UserRowActionsComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(UserRowActionsComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
