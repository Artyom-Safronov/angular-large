import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { ChannelPrefsListComponent } from "./channel-prefs-list.component";

describe("ChannelPrefsListComponent", () => {
    let component: ChannelPrefsListComponent;
    let fixture: ComponentFixture<ChannelPrefsListComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [ChannelPrefsListComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(ChannelPrefsListComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
