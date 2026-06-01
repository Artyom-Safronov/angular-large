import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { DateDisplayComponent } from "./date-display.component";

describe("DateDisplayComponent", () => {
    let component: DateDisplayComponent;
    let fixture: ComponentFixture<DateDisplayComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [DateDisplayComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(DateDisplayComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
