import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { InvoiceHeaderComponent } from "./invoice-header.component";

describe("InvoiceHeaderComponent", () => {
    let component: InvoiceHeaderComponent;
    let fixture: ComponentFixture<InvoiceHeaderComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [InvoiceHeaderComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(InvoiceHeaderComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
