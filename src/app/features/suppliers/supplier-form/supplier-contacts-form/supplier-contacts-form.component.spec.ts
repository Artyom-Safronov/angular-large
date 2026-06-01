import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { SupplierContactsFormComponent } from "./supplier-contacts-form.component";

describe("SupplierContactsFormComponent", () => {
    let component: SupplierContactsFormComponent;
    let fixture: ComponentFixture<SupplierContactsFormComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [SupplierContactsFormComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(SupplierContactsFormComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
