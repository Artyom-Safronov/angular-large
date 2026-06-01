import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { InvoiceTotalsPanelComponent } from "./invoice-totals-panel.component";

describe("InvoiceTotalsPanelComponent", () => {
    let component: InvoiceTotalsPanelComponent;
    let fixture: ComponentFixture<InvoiceTotalsPanelComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [InvoiceTotalsPanelComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(InvoiceTotalsPanelComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
