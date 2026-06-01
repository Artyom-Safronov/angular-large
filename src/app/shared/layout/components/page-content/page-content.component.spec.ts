import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { PageContentComponent } from "./page-content.component";

describe("PageContentComponent", () => {
    let component: PageContentComponent;
    let fixture: ComponentFixture<PageContentComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [PageContentComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(PageContentComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
