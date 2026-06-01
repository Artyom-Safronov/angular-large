import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { StatusHistoryListComponent } from "./status-history-list.component";

describe("StatusHistoryListComponent", () => {
    let component: StatusHistoryListComponent;
    let fixture: ComponentFixture<StatusHistoryListComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [StatusHistoryListComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(StatusHistoryListComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
