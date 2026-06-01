import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { ProductStatsPanelComponent } from "./product-stats-panel.component";

describe("ProductStatsPanelComponent", () => {
    let component: ProductStatsPanelComponent;
    let fixture: ComponentFixture<ProductStatsPanelComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [ProductStatsPanelComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(ProductStatsPanelComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
