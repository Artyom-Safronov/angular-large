import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { InvoiceStatusBadgeComponent } from "./invoice-status-badge.component";

describe("InvoiceStatusBadgeComponent", () => {
    let component: InvoiceStatusBadgeComponent;
    let fixture: ComponentFixture<InvoiceStatusBadgeComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [InvoiceStatusBadgeComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(InvoiceStatusBadgeComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
