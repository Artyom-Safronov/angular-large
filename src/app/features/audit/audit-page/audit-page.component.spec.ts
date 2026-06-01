import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { AuditPageComponent } from "./audit-page.component";

describe("AuditPageComponent", () => {
    let component: AuditPageComponent;
    let fixture: ComponentFixture<AuditPageComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [AuditPageComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(AuditPageComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
