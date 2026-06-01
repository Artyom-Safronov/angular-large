import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { UserBasicInfoFormComponent } from "./user-basic-info-form.component";

describe("UserBasicInfoFormComponent", () => {
    let component: UserBasicInfoFormComponent;
    let fixture: ComponentFixture<UserBasicInfoFormComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [UserBasicInfoFormComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(UserBasicInfoFormComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
