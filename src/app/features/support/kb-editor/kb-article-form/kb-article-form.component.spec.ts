import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { KbArticleFormComponent } from "./kb-article-form.component";

describe("KbArticleFormComponent", () => {
    let component: KbArticleFormComponent;
    let fixture: ComponentFixture<KbArticleFormComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [KbArticleFormComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(KbArticleFormComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
