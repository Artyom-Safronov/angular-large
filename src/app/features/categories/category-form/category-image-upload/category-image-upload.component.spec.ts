import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { CategoryImageUploadComponent } from "./category-image-upload.component";

describe("CategoryImageUploadComponent", () => {
    let component: CategoryImageUploadComponent;
    let fixture: ComponentFixture<CategoryImageUploadComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [CategoryImageUploadComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(CategoryImageUploadComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
