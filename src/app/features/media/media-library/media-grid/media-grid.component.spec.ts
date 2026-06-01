import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { MediaGridComponent } from "./media-grid.component";

describe("MediaGridComponent", () => {
    let component: MediaGridComponent;
    let fixture: ComponentFixture<MediaGridComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [MediaGridComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(MediaGridComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
