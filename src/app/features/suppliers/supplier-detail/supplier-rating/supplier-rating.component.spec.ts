import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { SupplierRatingComponent } from "./supplier-rating.component";

describe("SupplierRatingComponent", () => {
    let component: SupplierRatingComponent;
    let fixture: ComponentFixture<SupplierRatingComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [SupplierRatingComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(SupplierRatingComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
