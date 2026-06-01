import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { RefundFormComponent } from "./refund-form.component";

describe("RefundFormComponent", () => {
    let component: RefundFormComponent;
    let fixture: ComponentFixture<RefundFormComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [RefundFormComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(RefundFormComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
