import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { ConnectionArrowComponent } from "./connection-arrow.component";

describe("ConnectionArrowComponent", () => {
    let component: ConnectionArrowComponent;
    let fixture: ComponentFixture<ConnectionArrowComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [ConnectionArrowComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(ConnectionArrowComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
