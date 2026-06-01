import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { GalleryItemComponent } from "./gallery-item.component";

describe("GalleryItemComponent", () => {
    let component: GalleryItemComponent;
    let fixture: ComponentFixture<GalleryItemComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [GalleryItemComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(GalleryItemComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
