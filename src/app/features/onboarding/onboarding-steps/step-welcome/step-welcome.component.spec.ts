import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { StepWelcomeComponent } from "./step-welcome.component";

describe("StepWelcomeComponent", () => {
    let component: StepWelcomeComponent;
    let fixture: ComponentFixture<StepWelcomeComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [StepWelcomeComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(StepWelcomeComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
