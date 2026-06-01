import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { RolesPageComponent } from "./roles-page.component";

describe("RolesPageComponent", () => {
    let component: RolesPageComponent;
    let fixture: ComponentFixture<RolesPageComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [RolesPageComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(RolesPageComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
