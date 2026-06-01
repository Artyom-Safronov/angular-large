import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { RevenueBreakdownTableComponent } from "./revenue-breakdown-table.component";

describe("RevenueBreakdownTableComponent", () => {
    let component: RevenueBreakdownTableComponent;
    let fixture: ComponentFixture<RevenueBreakdownTableComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [RevenueBreakdownTableComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(RevenueBreakdownTableComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
