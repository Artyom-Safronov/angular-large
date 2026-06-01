import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { SupportPageComponent } from "./support-page.component";

describe("SupportPageComponent", () => {
    let component: SupportPageComponent;
    let fixture: ComponentFixture<SupportPageComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [SupportPageComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(SupportPageComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
