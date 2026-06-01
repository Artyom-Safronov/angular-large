import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { AuditFiltersComponent } from "./audit-filters.component";

describe("AuditFiltersComponent", () => {
    let component: AuditFiltersComponent;
    let fixture: ComponentFixture<AuditFiltersComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [AuditFiltersComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(AuditFiltersComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
