import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { PostTagsInputComponent } from "./post-tags-input.component";

describe("PostTagsInputComponent", () => {
    let component: PostTagsInputComponent;
    let fixture: ComponentFixture<PostTagsInputComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [PostTagsInputComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(PostTagsInputComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
