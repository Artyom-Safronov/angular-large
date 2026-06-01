import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { UserContactsFormComponent } from "./user-contacts-form.component";

describe("UserContactsFormComponent", () => {
    let component: UserContactsFormComponent;
    let fixture: ComponentFixture<UserContactsFormComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [UserContactsFormComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(UserContactsFormComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
