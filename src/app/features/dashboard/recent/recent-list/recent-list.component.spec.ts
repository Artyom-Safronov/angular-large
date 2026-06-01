import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { RecentListComponent } from "./recent-list.component";

describe("RecentListComponent", () => {
    let component: RecentListComponent;
    let fixture: ComponentFixture<RecentListComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [RecentListComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(RecentListComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
