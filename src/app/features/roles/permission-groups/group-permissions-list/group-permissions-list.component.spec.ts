import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { GroupPermissionsListComponent } from "./group-permissions-list.component";

describe("GroupPermissionsListComponent", () => {
    let component: GroupPermissionsListComponent;
    let fixture: ComponentFixture<GroupPermissionsListComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [GroupPermissionsListComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(GroupPermissionsListComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
