import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { CustomerSearchBarComponent } from "./customer-search-bar.component";

describe("CustomerSearchBarComponent", () => {
    let component: CustomerSearchBarComponent;
    let fixture: ComponentFixture<CustomerSearchBarComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [CustomerSearchBarComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(CustomerSearchBarComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
