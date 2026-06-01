import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { AttributeAssignPanelComponent } from "./attribute-assign-panel.component";

describe("AttributeAssignPanelComponent", () => {
    let component: AttributeAssignPanelComponent;
    let fixture: ComponentFixture<AttributeAssignPanelComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [AttributeAssignPanelComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(AttributeAssignPanelComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
