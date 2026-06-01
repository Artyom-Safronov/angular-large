import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { GroupsManagerComponent } from "./groups-manager.component";

describe("GroupsManagerComponent", () => {
    let component: GroupsManagerComponent;
    let fixture: ComponentFixture<GroupsManagerComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [GroupsManagerComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(GroupsManagerComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
