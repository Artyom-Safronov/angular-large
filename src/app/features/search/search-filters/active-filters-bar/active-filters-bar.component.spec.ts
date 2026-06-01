import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { ActiveFiltersBarComponent } from "./active-filters-bar.component";

describe("ActiveFiltersBarComponent", () => {
    let component: ActiveFiltersBarComponent;
    let fixture: ComponentFixture<ActiveFiltersBarComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [ActiveFiltersBarComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(ActiveFiltersBarComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
