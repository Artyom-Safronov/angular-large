import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { RoleFiltersComponent } from "./role-filters.component";

describe("RoleFiltersComponent", () => {
    let component: RoleFiltersComponent;
    let fixture: ComponentFixture<RoleFiltersComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [RoleFiltersComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(RoleFiltersComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
