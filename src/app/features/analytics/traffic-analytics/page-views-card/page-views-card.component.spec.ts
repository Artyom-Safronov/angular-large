import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { PageViewsCardComponent } from "./page-views-card.component";

describe("PageViewsCardComponent", () => {
    let component: PageViewsCardComponent;
    let fixture: ComponentFixture<PageViewsCardComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [PageViewsCardComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(PageViewsCardComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
