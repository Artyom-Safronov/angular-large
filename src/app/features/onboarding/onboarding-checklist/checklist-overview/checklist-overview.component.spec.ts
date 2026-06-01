import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { ChecklistOverviewComponent } from "./checklist-overview.component";

describe("ChecklistOverviewComponent", () => {
    let component: ChecklistOverviewComponent;
    let fixture: ComponentFixture<ChecklistOverviewComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [ChecklistOverviewComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(ChecklistOverviewComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
