import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { StoreFormComponent } from "./store-form.component";

describe("StoreFormComponent", () => {
    let component: StoreFormComponent;
    let fixture: ComponentFixture<StoreFormComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [StoreFormComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(StoreFormComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
