import { Component, OnInit, OnDestroy } from "@angular/core";
import { Subject } from "rxjs";
import { takeUntil } from "rxjs/operators";
import { TranslateService, TranslateModule } from "@ngx-translate/core";
import { Card } from "primeng/card";

@Component({
    selector: "app-orders-page",
    templateUrl: "./orders-page.component.html",
    styleUrls: ["./orders-page.component.css"],
    imports: [Card, TranslateModule]
})
export class OrdersPageComponent implements OnInit, OnDestroy {

    private destroy$ = new Subject<void>();

    constructor(private translate: TranslateService) {}

    ngOnInit(): void {}

    ngOnDestroy(): void {
        this.destroy$.next();
        this.destroy$.complete();
    }
}
