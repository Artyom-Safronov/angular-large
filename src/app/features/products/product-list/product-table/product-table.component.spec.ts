import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { ProductTableComponent } from "./product-table.component";

describe("ProductTableComponent", () => {
    let component: ProductTableComponent;
    let fixture: ComponentFixture<ProductTableComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [ProductTableComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(ProductTableComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
