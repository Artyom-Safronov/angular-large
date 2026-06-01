import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { CountResultsSummaryComponent } from "./count-results-summary.component";

describe("CountResultsSummaryComponent", () => {
    let component: CountResultsSummaryComponent;
    let fixture: ComponentFixture<CountResultsSummaryComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [CountResultsSummaryComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(CountResultsSummaryComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
