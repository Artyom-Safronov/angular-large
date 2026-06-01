import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { PermissionToggleComponent } from "./permission-toggle.component";

describe("PermissionToggleComponent", () => {
    let component: PermissionToggleComponent;
    let fixture: ComponentFixture<PermissionToggleComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [PermissionToggleComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(PermissionToggleComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
