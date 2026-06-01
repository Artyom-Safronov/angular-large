import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { MediaListViewComponent } from "./media-list-view.component";

describe("MediaListViewComponent", () => {
    let component: MediaListViewComponent;
    let fixture: ComponentFixture<MediaListViewComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [MediaListViewComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(MediaListViewComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
