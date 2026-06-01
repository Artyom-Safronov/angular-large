import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { StepCompleteComponent } from "./step-complete.component";

describe("StepCompleteComponent", () => {
    let component: StepCompleteComponent;
    let fixture: ComponentFixture<StepCompleteComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [StepCompleteComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(StepCompleteComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
