import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { PostListComponent } from "./post-list.component";

describe("PostListComponent", () => {
    let component: PostListComponent;
    let fixture: ComponentFixture<PostListComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [PostListComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(PostListComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
