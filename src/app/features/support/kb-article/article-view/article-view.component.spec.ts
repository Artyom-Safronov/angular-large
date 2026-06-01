import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { ArticleViewComponent } from "./article-view.component";

describe("ArticleViewComponent", () => {
    let component: ArticleViewComponent;
    let fixture: ComponentFixture<ArticleViewComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [ArticleViewComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(ArticleViewComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
