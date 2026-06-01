import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { CountFormComponent } from "./count-form.component";

describe("CountFormComponent", () => {
    let component: CountFormComponent;
    let fixture: ComponentFixture<CountFormComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [CountFormComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(CountFormComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
