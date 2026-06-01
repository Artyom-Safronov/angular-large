import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { UserRoleSelectComponent } from "./user-role-select.component";

describe("UserRoleSelectComponent", () => {
    let component: UserRoleSelectComponent;
    let fixture: ComponentFixture<UserRoleSelectComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [UserRoleSelectComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(UserRoleSelectComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
