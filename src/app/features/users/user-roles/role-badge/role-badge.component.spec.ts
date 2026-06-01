import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { RoleBadgeComponent } from "./role-badge.component";

describe("RoleBadgeComponent", () => {
    let component: RoleBadgeComponent;
    let fixture: ComponentFixture<RoleBadgeComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [RoleBadgeComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(RoleBadgeComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
