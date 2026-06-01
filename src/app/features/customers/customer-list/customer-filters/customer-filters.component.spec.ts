import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { CustomerFiltersComponent } from "./customer-filters.component";

describe("CustomerFiltersComponent", () => {
    let component: CustomerFiltersComponent;
    let fixture: ComponentFixture<CustomerFiltersComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [CustomerFiltersComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(CustomerFiltersComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
