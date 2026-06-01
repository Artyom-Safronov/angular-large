import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { PushStatsCardComponent } from "./push-stats-card.component";

describe("PushStatsCardComponent", () => {
    let component: PushStatsCardComponent;
    let fixture: ComponentFixture<PushStatsCardComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [PushStatsCardComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(PushStatsCardComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
