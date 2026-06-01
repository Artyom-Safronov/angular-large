import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { ProductPerformanceTableComponent } from "./product-performance-table.component";

describe("ProductPerformanceTableComponent", () => {
    let component: ProductPerformanceTableComponent;
    let fixture: ComponentFixture<ProductPerformanceTableComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [ProductPerformanceTableComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(ProductPerformanceTableComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
