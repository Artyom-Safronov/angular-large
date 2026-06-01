import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { RolePermissionsFormComponent } from "./role-permissions-form.component";

describe("RolePermissionsFormComponent", () => {
    let component: RolePermissionsFormComponent;
    let fixture: ComponentFixture<RolePermissionsFormComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [RolePermissionsFormComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(RolePermissionsFormComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
