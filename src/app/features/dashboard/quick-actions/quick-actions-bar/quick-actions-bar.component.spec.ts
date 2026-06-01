import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { QuickActionsBarComponent } from "./quick-actions-bar.component";

describe("QuickActionsBarComponent", () => {
    let component: QuickActionsBarComponent;
    let fixture: ComponentFixture<QuickActionsBarComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [QuickActionsBarComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(QuickActionsBarComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
