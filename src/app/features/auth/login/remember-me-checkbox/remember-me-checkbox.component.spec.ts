import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { RememberMeCheckboxComponent } from "./remember-me-checkbox.component";

describe("RememberMeCheckboxComponent", () => {
    let component: RememberMeCheckboxComponent;
    let fixture: ComponentFixture<RememberMeCheckboxComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [RememberMeCheckboxComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(RememberMeCheckboxComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
