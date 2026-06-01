import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { PostCategoryBadgeComponent } from "./post-category-badge.component";

describe("PostCategoryBadgeComponent", () => {
    let component: PostCategoryBadgeComponent;
    let fixture: ComponentFixture<PostCategoryBadgeComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [PostCategoryBadgeComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(PostCategoryBadgeComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
