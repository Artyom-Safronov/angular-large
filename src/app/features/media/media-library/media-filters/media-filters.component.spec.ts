import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { MediaFiltersComponent } from "./media-filters.component";

describe("MediaFiltersComponent", () => {
    let component: MediaFiltersComponent;
    let fixture: ComponentFixture<MediaFiltersComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [MediaFiltersComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(MediaFiltersComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
