import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { CustomerRowActionsComponent } from "./customer-row-actions.component";

describe("CustomerRowActionsComponent", () => {
    let component: CustomerRowActionsComponent;
    let fixture: ComponentFixture<CustomerRowActionsComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [CustomerRowActionsComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(CustomerRowActionsComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
