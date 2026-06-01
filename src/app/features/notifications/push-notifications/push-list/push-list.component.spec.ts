import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { PushListComponent } from "./push-list.component";

describe("PushListComponent", () => {
    let component: PushListComponent;
    let fixture: ComponentFixture<PushListComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [PushListComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(PushListComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
