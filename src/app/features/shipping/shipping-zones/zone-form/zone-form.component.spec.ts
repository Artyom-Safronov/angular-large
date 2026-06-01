import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { ZoneFormComponent } from "./zone-form.component";

describe("ZoneFormComponent", () => {
    let component: ZoneFormComponent;
    let fixture: ComponentFixture<ZoneFormComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [ZoneFormComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(ZoneFormComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
