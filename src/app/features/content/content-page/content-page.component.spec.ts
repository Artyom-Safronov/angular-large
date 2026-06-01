import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { ContentPageComponent } from "./content-page.component";

describe("ContentPageComponent", () => {
    let component: ContentPageComponent;
    let fixture: ComponentFixture<ContentPageComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [ContentPageComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(ContentPageComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
