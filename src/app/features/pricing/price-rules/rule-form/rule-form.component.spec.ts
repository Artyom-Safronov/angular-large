import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { RuleFormComponent } from "./rule-form.component";

describe("RuleFormComponent", () => {
    let component: RuleFormComponent;
    let fixture: ComponentFixture<RuleFormComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [RuleFormComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(RuleFormComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
