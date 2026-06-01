import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { IntegrationCardComponent } from "./integration-card.component";

describe("IntegrationCardComponent", () => {
    let component: IntegrationCardComponent;
    let fixture: ComponentFixture<IntegrationCardComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [IntegrationCardComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(IntegrationCardComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
