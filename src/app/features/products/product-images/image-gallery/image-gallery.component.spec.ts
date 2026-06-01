import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { ImageGalleryComponent } from "./image-gallery.component";

describe("ImageGalleryComponent", () => {
    let component: ImageGalleryComponent;
    let fixture: ComponentFixture<ImageGalleryComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [ImageGalleryComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(ImageGalleryComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
