import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { ExpandablePanelComponent } from "./expandable-panel.component";

describe("ExpandablePanelComponent", () => {
    let component: ExpandablePanelComponent;
    let fixture: ComponentFixture<ExpandablePanelComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [ExpandablePanelComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(ExpandablePanelComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
