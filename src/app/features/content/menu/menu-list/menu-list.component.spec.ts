import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { MenuListComponent } from "./menu-list.component";

describe("MenuListComponent", () => {
    let component: MenuListComponent;
    let fixture: ComponentFixture<MenuListComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [MenuListComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(MenuListComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
