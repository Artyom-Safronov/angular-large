import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { GroupsListComponent } from "./groups-list.component";

describe("GroupsListComponent", () => {
    let component: GroupsListComponent;
    let fixture: ComponentFixture<GroupsListComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [GroupsListComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(GroupsListComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
