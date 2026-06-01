import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { ChannelToggleComponent } from "./channel-toggle.component";

describe("ChannelToggleComponent", () => {
    let component: ChannelToggleComponent;
    let fixture: ComponentFixture<ChannelToggleComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [ChannelToggleComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(ChannelToggleComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
