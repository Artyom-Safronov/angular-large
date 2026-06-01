import { Component, OnInit, OnDestroy } from "@angular/core";
import { Subject } from "rxjs";
import { takeUntil } from "rxjs/operators";
import { TranslateService, TranslateModule } from "@ngx-translate/core";
import { Card } from "primeng/card";

@Component({
    selector: "app-activity-filter",
    templateUrl: "./activity-filter.component.html",
    styleUrls: ["./activity-filter.component.css"],
    imports: [Card, TranslateModule]
})
export class ActivityFilterComponent implements OnInit, OnDestroy {

    private destroy$ = new Subject<void>();

    constructor(private translate: TranslateService) {}

    ngOnInit(): void {}

    ngOnDestroy(): void {
        this.destroy$.next();
        this.destroy$.complete();
    }
}
