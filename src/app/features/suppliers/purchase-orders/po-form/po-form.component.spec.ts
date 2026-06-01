import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { PoFormComponent } from "./po-form.component";

describe("PoFormComponent", () => {
    let component: PoFormComponent;
    let fixture: ComponentFixture<PoFormComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [PoFormComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(PoFormComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
