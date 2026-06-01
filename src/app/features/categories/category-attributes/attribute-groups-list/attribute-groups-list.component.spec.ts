import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { AttributeGroupsListComponent } from "./attribute-groups-list.component";

describe("AttributeGroupsListComponent", () => {
    let component: AttributeGroupsListComponent;
    let fixture: ComponentFixture<AttributeGroupsListComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [AttributeGroupsListComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(AttributeGroupsListComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
