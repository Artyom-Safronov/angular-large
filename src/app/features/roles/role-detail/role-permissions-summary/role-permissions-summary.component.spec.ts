import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { RolePermissionsSummaryComponent } from "./role-permissions-summary.component";

describe("RolePermissionsSummaryComponent", () => {
    let component: RolePermissionsSummaryComponent;
    let fixture: ComponentFixture<RolePermissionsSummaryComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [RolePermissionsSummaryComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(RolePermissionsSummaryComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
