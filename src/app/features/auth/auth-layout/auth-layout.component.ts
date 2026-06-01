import { Component, OnInit, OnDestroy } from "@angular/core";
import { Subject } from "rxjs";
import { takeUntil } from "rxjs/operators";
import { TranslateService } from "@ngx-translate/core";
import { RouterOutlet } from "@angular/router";

@Component({
    selector: "app-auth-layout",
    templateUrl: "./auth-layout.component.html",
    styleUrls: ["./auth-layout.component.css"],
    imports: [RouterOutlet]
})
export class AuthLayoutComponent implements OnInit, OnDestroy {

    private destroy$ = new Subject<void>();

    constructor(private translate: TranslateService) {}

    ngOnInit(): void {}

    ngOnDestroy(): void {
        this.destroy$.next();
        this.destroy$.complete();
    }
}
