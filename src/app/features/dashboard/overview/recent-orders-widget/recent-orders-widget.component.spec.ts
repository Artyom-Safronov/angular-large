import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { RecentOrdersWidgetComponent } from "./recent-orders-widget.component";

describe("RecentOrdersWidgetComponent", () => {
    let component: RecentOrdersWidgetComponent;
    let fixture: ComponentFixture<RecentOrdersWidgetComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [RecentOrdersWidgetComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(RecentOrdersWidgetComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
