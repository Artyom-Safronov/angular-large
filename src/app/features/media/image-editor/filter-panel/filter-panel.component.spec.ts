import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { FilterPanelComponent } from "./filter-panel.component";

describe("FilterPanelComponent", () => {
    let component: FilterPanelComponent;
    let fixture: ComponentFixture<FilterPanelComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [FilterPanelComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(FilterPanelComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
