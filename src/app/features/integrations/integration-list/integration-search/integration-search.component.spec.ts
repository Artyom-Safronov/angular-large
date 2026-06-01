import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { IntegrationSearchComponent } from "./integration-search.component";

describe("IntegrationSearchComponent", () => {
    let component: IntegrationSearchComponent;
    let fixture: ComponentFixture<IntegrationSearchComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [IntegrationSearchComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(IntegrationSearchComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
