import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { AttributeListComponent } from "./attribute-list.component";

describe("AttributeListComponent", () => {
    let component: AttributeListComponent;
    let fixture: ComponentFixture<AttributeListComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [AttributeListComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(AttributeListComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
