import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { RelatedProductsListComponent } from "./related-products-list.component";

describe("RelatedProductsListComponent", () => {
    let component: RelatedProductsListComponent;
    let fixture: ComponentFixture<RelatedProductsListComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [RelatedProductsListComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(RelatedProductsListComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
