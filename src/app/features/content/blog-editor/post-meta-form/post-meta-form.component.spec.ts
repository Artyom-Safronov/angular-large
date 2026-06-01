import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { PostMetaFormComponent } from "./post-meta-form.component";

describe("PostMetaFormComponent", () => {
    let component: PostMetaFormComponent;
    let fixture: ComponentFixture<PostMetaFormComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [PostMetaFormComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(PostMetaFormComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
