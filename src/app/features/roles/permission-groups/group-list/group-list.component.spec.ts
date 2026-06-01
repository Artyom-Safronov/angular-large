import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { GroupListComponent } from "./group-list.component";

describe("GroupListComponent", () => {
    let component: GroupListComponent;
    let fixture: ComponentFixture<GroupListComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [GroupListComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(GroupListComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
