import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { StepConfigFormComponent } from "./step-config-form.component";

describe("StepConfigFormComponent", () => {
    let component: StepConfigFormComponent;
    let fixture: ComponentFixture<StepConfigFormComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [StepConfigFormComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(StepConfigFormComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
