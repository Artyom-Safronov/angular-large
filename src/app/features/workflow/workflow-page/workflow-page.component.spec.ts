import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { WorkflowPageComponent } from "./workflow-page.component";

describe("WorkflowPageComponent", () => {
    let component: WorkflowPageComponent;
    let fixture: ComponentFixture<WorkflowPageComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [WorkflowPageComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(WorkflowPageComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
