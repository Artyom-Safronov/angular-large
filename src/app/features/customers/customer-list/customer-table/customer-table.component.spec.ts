import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { CustomerTableComponent } from "./customer-table.component";

describe("CustomerTableComponent", () => {
    let component: CustomerTableComponent;
    let fixture: ComponentFixture<CustomerTableComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [CustomerTableComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(CustomerTableComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
