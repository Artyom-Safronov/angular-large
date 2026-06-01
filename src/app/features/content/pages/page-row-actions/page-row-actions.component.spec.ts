import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { PageRowActionsComponent } from "./page-row-actions.component";

describe("PageRowActionsComponent", () => {
    let component: PageRowActionsComponent;
    let fixture: ComponentFixture<PageRowActionsComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [PageRowActionsComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(PageRowActionsComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
