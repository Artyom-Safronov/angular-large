import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { FacebookConfigFormComponent } from "./facebook-config-form.component";

describe("FacebookConfigFormComponent", () => {
    let component: FacebookConfigFormComponent;
    let fixture: ComponentFixture<FacebookConfigFormComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [FacebookConfigFormComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(FacebookConfigFormComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
