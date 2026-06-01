import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { TimezoneSelectComponent } from "./timezone-select.component";

describe("TimezoneSelectComponent", () => {
    let component: TimezoneSelectComponent;
    let fixture: ComponentFixture<TimezoneSelectComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [TimezoneSelectComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(TimezoneSelectComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
