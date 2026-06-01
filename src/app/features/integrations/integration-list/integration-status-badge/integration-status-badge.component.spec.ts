import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { IntegrationStatusBadgeComponent } from "./integration-status-badge.component";

describe("IntegrationStatusBadgeComponent", () => {
    let component: IntegrationStatusBadgeComponent;
    let fixture: ComponentFixture<IntegrationStatusBadgeComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [IntegrationStatusBadgeComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(IntegrationStatusBadgeComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
