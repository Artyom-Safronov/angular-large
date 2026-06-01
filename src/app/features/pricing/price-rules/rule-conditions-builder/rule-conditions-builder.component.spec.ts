import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { RuleConditionsBuilderComponent } from "./rule-conditions-builder.component";

describe("RuleConditionsBuilderComponent", () => {
    let component: RuleConditionsBuilderComponent;
    let fixture: ComponentFixture<RuleConditionsBuilderComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [RuleConditionsBuilderComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(RuleConditionsBuilderComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
