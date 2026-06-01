import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { RuleListComponent } from "./rule-list.component";

describe("RuleListComponent", () => {
    let component: RuleListComponent;
    let fixture: ComponentFixture<RuleListComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [RuleListComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(RuleListComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
