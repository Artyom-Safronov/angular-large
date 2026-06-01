import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { ImageSortListComponent } from "./image-sort-list.component";

describe("ImageSortListComponent", () => {
    let component: ImageSortListComponent;
    let fixture: ComponentFixture<ImageSortListComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [ImageSortListComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(ImageSortListComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
