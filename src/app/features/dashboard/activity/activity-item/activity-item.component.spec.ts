import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { ActivityItemComponent } from "./activity-item.component";

describe("ActivityItemComponent", () => {
    let component: ActivityItemComponent;
    let fixture: ComponentFixture<ActivityItemComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [ActivityItemComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(ActivityItemComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
