import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { FaqCategoryFilterComponent } from "./faq-category-filter.component";

describe("FaqCategoryFilterComponent", () => {
    let component: FaqCategoryFilterComponent;
    let fixture: ComponentFixture<FaqCategoryFilterComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [FaqCategoryFilterComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(FaqCategoryFilterComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
