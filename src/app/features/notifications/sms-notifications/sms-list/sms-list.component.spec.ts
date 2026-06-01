import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { SmsListComponent } from "./sms-list.component";

describe("SmsListComponent", () => {
    let component: SmsListComponent;
    let fixture: ComponentFixture<SmsListComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [SmsListComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(SmsListComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
