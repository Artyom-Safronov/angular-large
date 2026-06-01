import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { SecurityFormComponent } from "./security-form.component";

describe("SecurityFormComponent", () => {
    let component: SecurityFormComponent;
    let fixture: ComponentFixture<SecurityFormComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [SecurityFormComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(SecurityFormComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
