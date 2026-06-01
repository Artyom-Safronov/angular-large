import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { KpiCardComponent } from "./kpi-card.component";

describe("KpiCardComponent", () => {
    let component: KpiCardComponent;
    let fixture: ComponentFixture<KpiCardComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [KpiCardComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(KpiCardComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
