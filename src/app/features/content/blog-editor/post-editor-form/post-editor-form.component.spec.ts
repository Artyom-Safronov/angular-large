import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { PostEditorFormComponent } from "./post-editor-form.component";

describe("PostEditorFormComponent", () => {
    let component: PostEditorFormComponent;
    let fixture: ComponentFixture<PostEditorFormComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [PostEditorFormComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(PostEditorFormComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
