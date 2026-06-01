import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { AlertsListComponent } from "./alerts-list.component";

describe("AlertsListComponent", () => {
    let component: AlertsListComponent;
    let fixture: ComponentFixture<AlertsListComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [AlertsListComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(AlertsListComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
