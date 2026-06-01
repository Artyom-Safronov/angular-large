import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { SecurityLogListComponent } from "./security-log-list.component";

describe("SecurityLogListComponent", () => {
    let component: SecurityLogListComponent;
    let fixture: ComponentFixture<SecurityLogListComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [SecurityLogListComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(SecurityLogListComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
