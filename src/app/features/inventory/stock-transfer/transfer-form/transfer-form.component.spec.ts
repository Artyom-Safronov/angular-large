import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { TransferFormComponent } from "./transfer-form.component";

describe("TransferFormComponent", () => {
    let component: TransferFormComponent;
    let fixture: ComponentFixture<TransferFormComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [TransferFormComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(TransferFormComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
