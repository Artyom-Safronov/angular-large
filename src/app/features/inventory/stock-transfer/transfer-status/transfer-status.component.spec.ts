import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { TransferStatusComponent } from "./transfer-status.component";

describe("TransferStatusComponent", () => {
    let component: TransferStatusComponent;
    let fixture: ComponentFixture<TransferStatusComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [TransferStatusComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(TransferStatusComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
