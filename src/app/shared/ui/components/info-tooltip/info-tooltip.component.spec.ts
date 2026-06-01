import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { InfoTooltipComponent } from "./info-tooltip.component";

describe("InfoTooltipComponent", () => {
    let component: InfoTooltipComponent;
    let fixture: ComponentFixture<InfoTooltipComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [InfoTooltipComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(InfoTooltipComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
