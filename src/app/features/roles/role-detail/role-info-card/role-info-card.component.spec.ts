import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { RoleInfoCardComponent } from "./role-info-card.component";

describe("RoleInfoCardComponent", () => {
    let component: RoleInfoCardComponent;
    let fixture: ComponentFixture<RoleInfoCardComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [RoleInfoCardComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(RoleInfoCardComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
