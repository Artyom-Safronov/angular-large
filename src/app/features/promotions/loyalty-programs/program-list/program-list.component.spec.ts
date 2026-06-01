import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { ProgramListComponent } from "./program-list.component";

describe("ProgramListComponent", () => {
    let component: ProgramListComponent;
    let fixture: ComponentFixture<ProgramListComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [ProgramListComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(ProgramListComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
