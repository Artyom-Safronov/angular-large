import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { ActivityFilterComponent } from "./activity-filter.component";

describe("ActivityFilterComponent", () => {
    let component: ActivityFilterComponent;
    let fixture: ComponentFixture<ActivityFilterComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [ActivityFilterComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(ActivityFilterComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
