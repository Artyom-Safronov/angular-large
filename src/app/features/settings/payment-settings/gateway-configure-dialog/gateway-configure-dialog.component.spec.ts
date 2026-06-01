import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { GatewayConfigureDialogComponent } from "./gateway-configure-dialog.component";

describe("GatewayConfigureDialogComponent", () => {
    let component: GatewayConfigureDialogComponent;
    let fixture: ComponentFixture<GatewayConfigureDialogComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [GatewayConfigureDialogComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(GatewayConfigureDialogComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
