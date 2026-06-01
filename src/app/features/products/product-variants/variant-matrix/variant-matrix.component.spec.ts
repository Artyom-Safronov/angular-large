import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { VariantMatrixComponent } from "./variant-matrix.component";

describe("VariantMatrixComponent", () => {
    let component: VariantMatrixComponent;
    let fixture: ComponentFixture<VariantMatrixComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [VariantMatrixComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(VariantMatrixComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
