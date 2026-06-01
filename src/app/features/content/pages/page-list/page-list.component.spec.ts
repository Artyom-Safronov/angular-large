import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { PageListComponent } from "./page-list.component";

describe("PageListComponent", () => {
    let component: PageListComponent;
    let fixture: ComponentFixture<PageListComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [PageListComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(PageListComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
