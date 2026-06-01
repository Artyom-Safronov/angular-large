import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { UpsConfigFormComponent } from "./ups-config-form.component";

describe("UpsConfigFormComponent", () => {
    let component: UpsConfigFormComponent;
    let fixture: ComponentFixture<UpsConfigFormComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [UpsConfigFormComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(UpsConfigFormComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
