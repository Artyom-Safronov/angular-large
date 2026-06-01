import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { BulkResultsCardComponent } from "./bulk-results-card.component";

describe("BulkResultsCardComponent", () => {
    let component: BulkResultsCardComponent;
    let fixture: ComponentFixture<BulkResultsCardComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [BulkResultsCardComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(BulkResultsCardComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
