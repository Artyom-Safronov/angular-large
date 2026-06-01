import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { MediaItemCardComponent } from "./media-item-card.component";

describe("MediaItemCardComponent", () => {
    let component: MediaItemCardComponent;
    let fixture: ComponentFixture<MediaItemCardComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [MediaItemCardComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(MediaItemCardComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
