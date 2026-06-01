import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { AcquisitionFunnelComponent } from "./acquisition-funnel.component";

describe("AcquisitionFunnelComponent", () => {
    let component: AcquisitionFunnelComponent;
    let fixture: ComponentFixture<AcquisitionFunnelComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [AcquisitionFunnelComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(AcquisitionFunnelComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
