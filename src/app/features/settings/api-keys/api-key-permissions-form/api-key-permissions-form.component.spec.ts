import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { ApiKeyPermissionsFormComponent } from "./api-key-permissions-form.component";

describe("ApiKeyPermissionsFormComponent", () => {
    let component: ApiKeyPermissionsFormComponent;
    let fixture: ComponentFixture<ApiKeyPermissionsFormComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [ApiKeyPermissionsFormComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(ApiKeyPermissionsFormComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
