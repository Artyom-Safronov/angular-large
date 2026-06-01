import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { MovementTypeBadgeComponent } from "./movement-type-badge.component";

describe("MovementTypeBadgeComponent", () => {
    let component: MovementTypeBadgeComponent;
    let fixture: ComponentFixture<MovementTypeBadgeComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [MovementTypeBadgeComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(MovementTypeBadgeComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
