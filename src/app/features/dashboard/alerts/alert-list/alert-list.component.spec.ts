import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { AlertListComponent } from "./alert-list.component";

describe("AlertListComponent", () => {
    let component: AlertListComponent;
    let fixture: ComponentFixture<AlertListComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [AlertListComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(AlertListComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
