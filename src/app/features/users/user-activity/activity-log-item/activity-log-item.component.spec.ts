import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { ActivityLogItemComponent } from "./activity-log-item.component";

describe("ActivityLogItemComponent", () => {
    let component: ActivityLogItemComponent;
    let fixture: ComponentFixture<ActivityLogItemComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [ActivityLogItemComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(ActivityLogItemComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
