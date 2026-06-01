import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { GoogleConfigFormComponent } from "./google-config-form.component";

describe("GoogleConfigFormComponent", () => {
    let component: GoogleConfigFormComponent;
    let fixture: ComponentFixture<GoogleConfigFormComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [GoogleConfigFormComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(GoogleConfigFormComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
