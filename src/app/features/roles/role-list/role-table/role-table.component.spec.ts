import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { RoleTableComponent } from "./role-table.component";

describe("RoleTableComponent", () => {
    let component: RoleTableComponent;
    let fixture: ComponentFixture<RoleTableComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [RoleTableComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(RoleTableComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
