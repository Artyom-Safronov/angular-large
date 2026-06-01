import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { ProductGalleryComponent } from "./product-gallery.component";

describe("ProductGalleryComponent", () => {
    let component: ProductGalleryComponent;
    let fixture: ComponentFixture<ProductGalleryComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [ProductGalleryComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(ProductGalleryComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
