import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { ZoneListComponent } from "./zone-list.component";

describe("ZoneListComponent", () => {
    let component: ZoneListComponent;
    let fixture: ComponentFixture<ZoneListComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [ZoneListComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(ZoneListComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
