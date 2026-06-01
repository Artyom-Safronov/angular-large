import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { SupplierRowActionsComponent } from "./supplier-row-actions.component";

describe("SupplierRowActionsComponent", () => {
    let component: SupplierRowActionsComponent;
    let fixture: ComponentFixture<SupplierRowActionsComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [SupplierRowActionsComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(SupplierRowActionsComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
