import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { CustomerOrdersListComponent } from "./customer-orders-list.component";

describe("CustomerOrdersListComponent", () => {
    let component: CustomerOrdersListComponent;
    let fixture: ComponentFixture<CustomerOrdersListComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [CustomerOrdersListComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(CustomerOrdersListComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
