import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { StatusFlowStepperComponent } from "./status-flow-stepper.component";

describe("StatusFlowStepperComponent", () => {
    let component: StatusFlowStepperComponent;
    let fixture: ComponentFixture<StatusFlowStepperComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [StatusFlowStepperComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(StatusFlowStepperComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
