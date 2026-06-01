import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { RelatedArticlesListComponent } from "./related-articles-list.component";

describe("RelatedArticlesListComponent", () => {
    let component: RelatedArticlesListComponent;
    let fixture: ComponentFixture<RelatedArticlesListComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [RelatedArticlesListComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(RelatedArticlesListComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
