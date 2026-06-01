import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { RecentItemComponent } from "./recent-item.component";

describe("RecentItemComponent", () => {
    let component: RecentItemComponent;
    let fixture: ComponentFixture<RecentItemComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [RecentItemComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(RecentItemComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
