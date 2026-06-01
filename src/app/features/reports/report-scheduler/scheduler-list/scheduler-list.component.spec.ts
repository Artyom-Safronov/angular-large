import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { SchedulerListComponent } from "./scheduler-list.component";

describe("SchedulerListComponent", () => {
    let component: SchedulerListComponent;
    let fixture: ComponentFixture<SchedulerListComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [SchedulerListComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(SchedulerListComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
