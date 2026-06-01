import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { MenuItemFormComponent } from "./menu-item-form.component";

describe("MenuItemFormComponent", () => {
    let component: MenuItemFormComponent;
    let fixture: ComponentFixture<MenuItemFormComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [MenuItemFormComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(MenuItemFormComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
