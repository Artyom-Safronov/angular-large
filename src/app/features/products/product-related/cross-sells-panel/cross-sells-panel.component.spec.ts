import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { CrossSellsPanelComponent } from "./cross-sells-panel.component";

describe("CrossSellsPanelComponent", () => {
    let component: CrossSellsPanelComponent;
    let fixture: ComponentFixture<CrossSellsPanelComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [CrossSellsPanelComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(CrossSellsPanelComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
