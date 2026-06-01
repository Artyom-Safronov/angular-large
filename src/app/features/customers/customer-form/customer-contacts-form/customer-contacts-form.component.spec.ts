import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { CustomerContactsFormComponent } from "./customer-contacts-form.component";

describe("CustomerContactsFormComponent", () => {
    let component: CustomerContactsFormComponent;
    let fixture: ComponentFixture<CustomerContactsFormComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [CustomerContactsFormComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(CustomerContactsFormComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
