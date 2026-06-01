import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { ActivityFeedComponent } from "./activity-feed.component";

describe("ActivityFeedComponent", () => {
    let component: ActivityFeedComponent;
    let fixture: ComponentFixture<ActivityFeedComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [ActivityFeedComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(ActivityFeedComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
