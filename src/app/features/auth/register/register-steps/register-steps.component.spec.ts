import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { RegisterStepsComponent } from "./register-steps.component";

describe("RegisterStepsComponent", () => {
    let component: RegisterStepsComponent;
    let fixture: ComponentFixture<RegisterStepsComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [RegisterStepsComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(RegisterStepsComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
