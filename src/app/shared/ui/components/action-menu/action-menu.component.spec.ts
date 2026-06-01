import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { ActionMenuComponent } from "./action-menu.component";

describe("ActionMenuComponent", () => {
    let component: ActionMenuComponent;
    let fixture: ComponentFixture<ActionMenuComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [ActionMenuComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(ActionMenuComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
