import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { PushComposeFormComponent } from "./push-compose-form.component";

describe("PushComposeFormComponent", () => {
    let component: PushComposeFormComponent;
    let fixture: ComponentFixture<PushComposeFormComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [PushComposeFormComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(PushComposeFormComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
