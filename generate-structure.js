#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");

const PROJECT_ROOT = __dirname;
const SRC = path.join(PROJECT_ROOT, "src");
const APP = path.join(SRC, "app");

let fileCount = 0;
let moduleCount = 0;
let componentCount = 0;

// ─── Utilities ────────────────────────────────────────────────────────────────

function mkdirp(dir) {
    fs.mkdirSync(dir, { recursive: true });
}

function write(filePath, content) {
    mkdirp(path.dirname(filePath));
    fs.writeFileSync(filePath, content, "utf8");
    fileCount++;
}

function pascal(str) {
    return str.replace(/(^|[-_])([a-z])/g, (_, __, c) => c.toUpperCase());
}

function camel(str) {
    const p = pascal(str);
    return p[0].toLowerCase() + p.slice(1);
}

function humanize(str) {
    return str.split("-").map(w => w[0].toUpperCase() + w.slice(1)).join(" ");
}

// ─── Feature & Sub-module Definitions ────────────────────────────────────────

function sub(name, components) {
    return { name, components };
}

function feat(name, submodules, rootComponents) {
    return { name, submodules, rootComponents: rootComponents || [] };
}

const FEATURES = [
    // 1. AUTH — 5 submodules, 16 components
    feat("auth", [
        sub("login", ["login-form", "login-social", "login-header", "remember-me-checkbox"]),
        sub("register", ["register-form", "register-steps", "terms-agreement"]),
        sub("forgot-password", ["forgot-password-form", "email-sent-message"]),
        sub("reset-password", ["reset-password-form", "password-strength-indicator"]),
        sub("two-factor", ["two-factor-form", "qr-code-display", "backup-codes-list"])
    ], ["auth-layout"]),

    // 2. DASHBOARD — 8 submodules, 25 components
    feat("dashboard", [
        sub("overview", ["stats-summary", "quick-stats-grid", "recent-orders-widget", "revenue-chart-widget"]),
        sub("widgets", ["widget-container", "kpi-card", "metric-widget", "trend-indicator"]),
        sub("charts", ["line-chart", "bar-chart", "pie-chart", "area-chart"]),
        sub("activity", ["activity-feed", "activity-item", "activity-filter"]),
        sub("alerts", ["alert-list", "alert-badge", "alert-detail-dialog"]),
        sub("quick-actions", ["quick-actions-bar", "action-button"]),
        sub("recent", ["recent-list", "recent-item"]),
        sub("favorites", ["favorites-list", "favorites-item"])
    ], ["dashboard-page"]),

    // 3. USERS — 10 submodules, 29 components
    feat("users", [
        sub("user-list", ["user-table", "user-filters", "user-search-bar", "user-row-actions"]),
        sub("user-detail", ["user-info-card", "user-stats-panel", "user-avatar"]),
        sub("user-form", ["user-basic-info-form", "user-contacts-form", "user-role-select"]),
        sub("user-profile", ["profile-header", "profile-tabs", "profile-settings-form"]),
        sub("user-roles", ["roles-list", "role-badge", "role-assign-dialog"]),
        sub("user-permissions", ["permission-tree", "permission-toggle"]),
        sub("user-activity", ["activity-timeline", "activity-log-item"]),
        sub("user-groups", ["groups-list", "group-assign-dialog"]),
        sub("user-import", ["import-form", "import-mapping", "import-preview-table"]),
        sub("user-export", ["export-options-panel", "export-progress"])
    ], ["users-page"]),

    // 4. ROLES — 5 submodules, 13 components
    feat("roles", [
        sub("role-list", ["role-table", "role-filters", "role-row-actions"]),
        sub("role-detail", ["role-info-card", "role-permissions-summary"]),
        sub("role-form", ["role-basic-form", "role-permissions-form"]),
        sub("permission-matrix", ["matrix-table", "matrix-cell", "matrix-group-header"]),
        sub("permission-groups", ["group-list", "group-permissions-list"])
    ], ["roles-page"]),

    // 5. PRODUCTS — 11 submodules, 34 components
    feat("products", [
        sub("product-list", ["product-table", "product-card", "product-filters", "product-search"]),
        sub("product-detail", ["product-info", "product-gallery", "product-stats-panel"]),
        sub("product-form", ["product-basic-form", "product-description-editor", "product-media-form"]),
        sub("product-variants", ["variant-table", "variant-form", "variant-matrix"]),
        sub("product-images", ["image-gallery", "image-upload-zone", "image-sort-list"]),
        sub("product-pricing", ["pricing-tiers-table", "pricing-form", "price-history-chart"]),
        sub("product-inventory", ["inventory-status-badge", "stock-level-indicator"]),
        sub("product-attributes", ["attribute-list", "attribute-form", "attribute-values-list"]),
        sub("product-related", ["related-products-list", "cross-sells-panel", "upsells-panel"]),
        sub("product-reviews", ["reviews-list", "review-item", "reviews-summary-stars"]),
        sub("product-seo", ["seo-form", "seo-preview-card"])
    ], ["products-page"]),

    // 6. CATEGORIES — 5 submodules, 14 components
    feat("categories", [
        sub("category-list", ["category-table", "category-tree-view", "category-breadcrumb"]),
        sub("category-detail", ["category-info-card", "category-products-count"]),
        sub("category-form", ["category-basic-form", "category-parent-select", "category-image-upload"]),
        sub("category-tree", ["tree-node", "tree-drag-drop-area", "tree-actions-menu"]),
        sub("category-attributes", ["attribute-groups-list", "attribute-assign-panel"])
    ], ["categories-page"]),

    // 7. ORDERS — 9 submodules, 28 components
    feat("orders", [
        sub("order-list", ["order-table", "order-filters", "order-search-bar", "order-status-badge"]),
        sub("order-detail", ["order-summary-card", "order-items-table", "order-timeline"]),
        sub("order-create", ["order-customer-select", "order-item-add-form", "order-totals-panel"]),
        sub("order-status", ["status-flow-stepper", "status-update-dialog", "status-history-list"]),
        sub("order-payment", ["payment-info-card", "payment-actions-panel", "payment-history-table"]),
        sub("order-shipping", ["shipping-info-card", "shipping-label-print", "tracking-info-panel"]),
        sub("order-refund", ["refund-form", "refund-items-table", "refund-summary-card"]),
        sub("order-notes", ["notes-list", "note-add-form"]),
        sub("order-history", ["history-timeline", "history-diff-viewer"])
    ], ["orders-page"]),

    // 8. CUSTOMERS — 9 submodules, 29 components
    feat("customers", [
        sub("customer-list", ["customer-table", "customer-filters", "customer-search-bar", "customer-row-actions"]),
        sub("customer-detail", ["customer-info-card", "customer-stats-panel", "customer-summary"]),
        sub("customer-form", ["customer-basic-form", "customer-address-form", "customer-contacts-form"]),
        sub("customer-orders", ["customer-orders-list", "order-mini-card"]),
        sub("customer-address", ["address-list", "address-form", "address-card"]),
        sub("customer-groups", ["groups-list", "group-assign-panel", "groups-manager"]),
        sub("customer-segments", ["segments-list", "segment-form", "segment-rules-builder"]),
        sub("customer-loyalty", ["loyalty-points-card", "loyalty-tiers-list", "points-history-table"]),
        sub("customer-import", ["import-form", "import-results-table", "import-mapping-form"])
    ], ["customers-page"]),

    // 9. INVENTORY — 8 submodules, 24 components
    feat("inventory", [
        sub("inventory-list", ["inventory-table", "stock-level-badge", "inventory-filters"]),
        sub("inventory-detail", ["stock-info-card", "stock-history-chart"]),
        sub("stock-movements", ["movements-table", "movement-item", "movement-type-badge"]),
        sub("stock-adjustments", ["adjustment-form", "adjustment-reason-select"]),
        sub("stock-alerts", ["alerts-list", "alert-threshold-form", "alert-severity-badge"]),
        sub("warehouse", ["warehouse-list", "warehouse-card", "warehouse-form"]),
        sub("stock-transfer", ["transfer-form", "transfer-items-table", "transfer-status"]),
        sub("stock-count", ["count-form", "count-items-table", "count-results-summary"])
    ], ["inventory-page"]),

    // 10. SUPPLIERS — 7 submodules, 21 components
    feat("suppliers", [
        sub("supplier-list", ["supplier-table", "supplier-filters", "supplier-row-actions"]),
        sub("supplier-detail", ["supplier-info-card", "supplier-contacts-panel", "supplier-rating"]),
        sub("supplier-form", ["supplier-basic-form", "supplier-address-form", "supplier-contacts-form"]),
        sub("supplier-products", ["supplier-product-list", "product-assign-dialog"]),
        sub("supplier-orders", ["purchase-order-list", "order-mini-card"]),
        sub("supplier-contacts", ["contacts-list", "contact-form"]),
        sub("purchase-orders", ["po-list", "po-detail-card", "po-form", "po-items-table"])
    ], ["suppliers-page"]),

    // 11. FINANCE — 10 submodules, 31 components
    feat("finance", [
        sub("invoices", ["invoice-list", "invoice-filters", "invoice-status-badge"]),
        sub("invoice-detail", ["invoice-header", "invoice-items-table", "invoice-totals-panel"]),
        sub("invoice-form", ["invoice-basic-form", "invoice-line-items", "invoice-discount-form"]),
        sub("payments", ["payment-list", "payment-filters", "payment-method-badge"]),
        sub("payment-detail", ["payment-info-card", "payment-transactions-table"]),
        sub("credit-notes", ["credit-note-list", "credit-note-form", "credit-note-detail"]),
        sub("expenses", ["expense-list", "expense-form", "expense-category-select"]),
        sub("tax-rates", ["tax-rate-list", "tax-rate-form", "tax-zone-select"]),
        sub("finance-reports", ["revenue-summary-card", "profit-loss-table", "cash-flow-chart"]),
        sub("currencies", ["currency-list", "currency-form", "exchange-rate-table"])
    ], ["finance-page"]),

    // 12. SHIPPING — 6 submodules, 19 components
    feat("shipping", [
        sub("shipment-list", ["shipment-table", "shipment-filters", "shipment-status-badge"]),
        sub("shipment-detail", ["shipment-info-card", "tracking-timeline"]),
        sub("shipping-methods", ["method-list", "method-form", "method-rates-table"]),
        sub("carriers", ["carrier-list", "carrier-form", "carrier-logo"]),
        sub("tracking", ["tracking-form", "tracking-result-card", "tracking-map"]),
        sub("shipping-zones", ["zone-list", "zone-form", "zone-rates-table"])
    ], ["shipping-page"]),

    // 13. PROMOTIONS — 9 submodules, 28 components
    feat("promotions", [
        sub("discount-list", ["discount-table", "discount-filters", "discount-type-badge"]),
        sub("discount-form", ["discount-basic-form", "discount-conditions-builder", "discount-limits-form"]),
        sub("coupon-list", ["coupon-table", "coupon-filters", "coupon-code-badge"]),
        sub("coupon-form", ["coupon-basic-form", "coupon-restrictions-form"]),
        sub("vouchers", ["voucher-list", "voucher-form", "voucher-balance-card"]),
        sub("flash-sales", ["flash-sale-list", "flash-sale-form", "countdown-timer"]),
        sub("bundles", ["bundle-list", "bundle-form", "bundle-items-selector"]),
        sub("loyalty-programs", ["program-list", "program-form", "rewards-list"]),
        sub("referrals", ["referral-list", "referral-stats-card", "referral-settings-form"])
    ], ["promotions-page"]),

    // 14. CONTENT — 10 submodules, 33 components
    feat("content", [
        sub("pages", ["page-list", "page-status-badge", "page-row-actions"]),
        sub("page-editor", ["editor-toolbar", "editor-canvas", "editor-sidebar", "block-library-panel"]),
        sub("blog", ["post-list", "post-card", "post-category-badge"]),
        sub("blog-editor", ["post-editor-form", "post-meta-form", "post-tags-input"]),
        sub("banners", ["banner-list", "banner-form", "banner-preview-card"]),
        sub("menu", ["menu-list", "menu-builder", "menu-item-form"]),
        sub("testimonials", ["testimonial-list", "testimonial-form", "testimonial-rating-stars"]),
        sub("faq", ["faq-list", "faq-form", "faq-category-filter"]),
        sub("seo-tools", ["seo-overview-panel", "seo-settings-form", "sitemap-generator"]),
        sub("translations", ["translation-list", "translation-editor", "language-selector"])
    ], ["content-page"]),

    // 15. MEDIA — 4 submodules, 14 components
    feat("media", [
        sub("media-library", ["media-grid", "media-list-view", "media-filters", "media-item-card"]),
        sub("media-upload", ["upload-dropzone", "upload-progress-bar", "upload-queue-list"]),
        sub("media-gallery", ["gallery-grid", "gallery-item", "lightbox-viewer"]),
        sub("image-editor", ["crop-tool", "resize-tool-panel", "filter-panel"])
    ], ["media-page"]),

    // 16. ANALYTICS — 7 submodules, 23 components
    feat("analytics", [
        sub("sales-analytics", ["sales-chart", "sales-table", "sales-kpi-cards"]),
        sub("customer-analytics", ["customer-growth-chart", "acquisition-funnel", "retention-chart"]),
        sub("product-analytics", ["product-performance-table", "top-products-chart", "category-breakdown"]),
        sub("traffic-analytics", ["traffic-chart", "traffic-sources-table", "page-views-card"]),
        sub("conversion-analytics", ["conversion-funnel-chart", "conversion-rate-card", "ab-test-table"]),
        sub("revenue-analytics", ["revenue-chart", "revenue-breakdown-table", "mrr-trend-card"]),
        sub("analytics-dashboard", ["analytics-overview", "kpi-summary-grid", "date-range-picker"])
    ], ["analytics-page"]),

    // 17. REPORTS — 8 submodules, 18 components
    feat("reports", [
        sub("sales-report", ["sales-report-table", "sales-report-chart"]),
        sub("inventory-report", ["inventory-report-table", "low-stock-alert-list"]),
        sub("customer-report", ["customer-report-table", "customer-growth-chart"]),
        sub("financial-report", ["financial-report-table", "pnl-summary-card"]),
        sub("shipping-report", ["shipping-report-table", "delivery-stats-card"]),
        sub("tax-report", ["tax-report-table", "tax-summary-panel"]),
        sub("report-scheduler", ["scheduler-list", "scheduler-form"]),
        sub("report-export", ["export-options-form", "export-history-table"])
    ], ["reports-page"]),

    // 18. NOTIFICATIONS — 6 submodules, 19 components
    feat("notifications", [
        sub("notification-list", ["notification-table", "notification-item", "notification-type-badge"]),
        sub("notification-settings", ["settings-channels-form", "channel-toggle"]),
        sub("email-templates", ["template-list", "template-card", "template-preview-dialog"]),
        sub("template-editor", ["editor-toolbar", "template-canvas", "variable-panel"]),
        sub("push-notifications", ["push-list", "push-compose-form", "push-stats-card"]),
        sub("sms-notifications", ["sms-list", "sms-compose-form", "sms-stats-card"])
    ], ["notifications-page"]),

    // 19. SUPPORT — 7 submodules, 24 components
    feat("support", [
        sub("ticket-list", ["ticket-table", "ticket-filters", "ticket-priority-badge", "ticket-status-badge"]),
        sub("ticket-detail", ["ticket-header", "ticket-messages-thread", "ticket-sidebar", "ticket-reply-form"]),
        sub("ticket-create", ["ticket-form", "attachment-upload"]),
        sub("knowledge-base", ["kb-list", "kb-card", "kb-search-bar"]),
        sub("kb-article", ["article-view", "article-feedback", "related-articles-list"]),
        sub("kb-editor", ["kb-article-form", "kb-categories-select"]),
        sub("live-chat", ["chat-window", "chat-message-bubble", "chat-input-bar", "chat-users-sidebar"])
    ], ["support-page"]),

    // 20. SETTINGS — 10 submodules, 31 components
    feat("settings", [
        sub("general-settings", ["general-form", "logo-upload-zone", "timezone-select"]),
        sub("store-settings", ["store-form", "currency-select", "localization-form"]),
        sub("payment-settings", ["payment-form", "gateway-list", "gateway-configure-dialog"]),
        sub("shipping-settings", ["shipping-form", "method-list", "zone-configure-panel"]),
        sub("tax-settings", ["tax-form", "tax-classes-list", "tax-exemptions-form"]),
        sub("email-settings", ["email-server-form", "email-test-panel"]),
        sub("api-keys", ["api-key-list", "api-key-form", "api-key-permissions-form"]),
        sub("webhooks", ["webhook-list", "webhook-form", "webhook-logs-table"]),
        sub("security-settings", ["security-form", "two-factor-setup-wizard", "session-management-table"]),
        sub("backup", ["backup-list", "backup-create-form", "restore-confirm-dialog"])
    ], ["settings-page"]),

    // 21. MARKETPLACE — 5 submodules, 16 components
    feat("marketplace", [
        sub("vendor-list", ["vendor-table", "vendor-card", "vendor-status-badge"]),
        sub("vendor-detail", ["vendor-info-card", "vendor-stats-panel", "vendor-products-table"]),
        sub("vendor-form", ["vendor-basic-form", "vendor-documents-upload", "vendor-commission-form"]),
        sub("vendor-products", ["vendor-product-list", "vendor-product-approve-dialog"]),
        sub("vendor-payouts", ["payout-list", "payout-form", "payout-history-table"])
    ], ["marketplace-page"]),

    // 22. SEARCH — 3 submodules, 10 components
    feat("search", [
        sub("search-results", ["result-list", "result-item-card", "result-type-badge"]),
        sub("search-filters", ["filter-panel", "filter-chip", "active-filters-bar"]),
        sub("advanced-search", ["advanced-search-form", "search-history-list", "saved-searches-panel"])
    ], ["search-page"]),

    // 23. AUDIT — 2 submodules, 7 components
    feat("audit", [
        sub("audit-log", ["audit-table", "audit-filters", "audit-detail-dialog"]),
        sub("change-history", ["history-timeline", "history-diff-viewer", "history-restore-dialog"])
    ], ["audit-page"]),

    // 24. WORKFLOW — 3 submodules, 11 components
    feat("workflow", [
        sub("workflow-list", ["workflow-table", "workflow-card", "workflow-status-badge"]),
        sub("workflow-builder", ["builder-canvas", "step-palette-panel", "step-config-form", "connection-arrow"]),
        sub("approvals", ["approval-list", "approval-detail-card", "approval-actions-bar"])
    ], ["workflow-page"]),

    // 25. INTEGRATIONS — 4 submodules, 14 components
    feat("integrations", [
        sub("integration-list", ["integration-card", "integration-status-badge", "integration-search"]),
        sub("payment-gateways", ["stripe-config-form", "paypal-config-form", "gateway-test-panel"]),
        sub("shipping-providers", ["fedex-config-form", "ups-config-form", "provider-test-panel"]),
        sub("social-integrations", ["google-config-form", "facebook-config-form", "oauth-status-card"])
    ], ["integrations-page"]),

    // 26. ONBOARDING — 2 submodules, 8 components
    feat("onboarding", [
        sub("onboarding-steps", ["step-welcome", "step-store-setup", "step-payment-setup", "step-complete"]),
        sub("onboarding-checklist", ["checklist-item", "progress-bar-card", "checklist-overview"])
    ], ["onboarding-page"]),

    // 27. PROFILE — 4 submodules, 13 components
    feat("profile", [
        sub("profile-settings", ["profile-form", "avatar-upload-zone", "change-password-form"]),
        sub("profile-preferences", ["preferences-form", "theme-selector", "language-picker"]),
        sub("profile-notifications", ["notification-prefs-form", "channel-prefs-list"]),
        sub("profile-security", ["security-info-card", "active-sessions-table", "security-log-list"])
    ], ["profile-page"]),

    // 28. PRICING — 4 submodules, 13 components
    feat("pricing", [
        sub("price-lists", ["price-list-table", "price-list-form", "price-list-items-table"]),
        sub("price-rules", ["rule-list", "rule-form", "rule-conditions-builder"]),
        sub("tier-pricing", ["tier-table", "tier-form", "tier-preview-card"]),
        sub("bulk-pricing", ["bulk-upload-zone", "bulk-preview-table", "bulk-results-card"])
    ], ["pricing-page"])
];

// ─── Template Generators ──────────────────────────────────────────────────────

function moduleFile(name, components, imports, hasRouting) {
    const className = pascal(name) + "Module";
    const routingImport = hasRouting !== false
        ? `import { ${pascal(name)}RoutingModule } from "./${name}-routing.module";\n`
        : "";
    const compImports = components.map(c =>
        `import { ${pascal(c)}Component } from "./${c}/${c}.component";`
    ).join("\n");
    const declarations = components.map(c => `        ${pascal(c)}Component`).join(",\n");
    const routingRef = hasRouting !== false ? `        ${pascal(name)}RoutingModule,\n` : "";
    const extraImports = (imports || []).map(i => `        ${i},`).join("\n");

    return `import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { RouterModule } from "@angular/router";
import { TranslateModule } from "@ngx-translate/core";
import { ButtonModule } from "primeng/button";
import { TableModule } from "primeng/table";
import { CardModule } from "primeng/card";
import { InputTextModule } from "primeng/inputtext";
import { DialogModule } from "primeng/dialog";
import { ToastModule } from "primeng/toast";
import { DropdownModule } from "primeng/dropdown";
import { PaginatorModule } from "primeng/paginator";
import { ProgressSpinnerModule } from "primeng/progressspinner";
import { TagModule } from "primeng/tag";
import { BadgeModule } from "primeng/badge";
import { MenuModule } from "primeng/menu";
import { ConfirmDialogModule } from "primeng/confirmdialog";
${routingImport}${compImports ? compImports + "\n" : ""}
@NgModule({
    declarations: [
${declarations}
    ],
    imports: [
        CommonModule,
        FormsModule,
        ReactiveFormsModule,
        RouterModule,
        TranslateModule,
        ButtonModule,
        TableModule,
        CardModule,
        InputTextModule,
        DialogModule,
        ToastModule,
        DropdownModule,
        PaginatorModule,
        ProgressSpinnerModule,
        TagModule,
        BadgeModule,
        MenuModule,
        ConfirmDialogModule,
${routingRef}${extraImports}
    ],
    exports: [
${declarations}
    ]
})
export class ${className} {}
`;
}

function routingFile(name, routes) {
    const className = pascal(name) + "RoutingModule";
    const compImports = (routes || [])
        .filter(r => r.component)
        .map(r => `import { ${pascal(r.component)}Component } from "./${r.component}/${r.component}.component";`)
        .join("\n");

    const routeLines = (routes || []).map(r => {
        if (r.redirectTo !== undefined) {
            return `        { path: "${r.path}", redirectTo: "${r.redirectTo}", pathMatch: "full" }`;
        }
        if (r.loadChildren) {
            return `        {\n            path: "${r.path}",\n            loadChildren: () => import("${r.loadChildren}").then(m => m.${pascal(r.module)}Module)\n        }`;
        }
        if (r.component) {
            return `        { path: "${r.path}", component: ${pascal(r.component)}Component }`;
        }
        return `        { path: "${r.path}", children: [] }`;
    }).join(",\n");

    return `import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
${compImports ? compImports + "\n" : ""}
const routes: Routes = [
${routeLines}
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class ${className} {}
`;
}

function componentTs(name, selector) {
    const className = pascal(name) + "Component";
    const sel = selector || ("app-" + name);
    return `import { Component, OnInit, OnDestroy } from "@angular/core";
import { Subject } from "rxjs";
import { takeUntil } from "rxjs/operators";
import { TranslateService } from "@ngx-translate/core";

@Component({
    selector: "${sel}",
    templateUrl: "./${name}.component.html",
    styleUrls: ["./${name}.component.css"]
})
export class ${className} implements OnInit, OnDestroy {

    private destroy$ = new Subject<void>();

    constructor(private translate: TranslateService) {}

    ngOnInit(): void {}

    ngOnDestroy(): void {
        this.destroy$.next();
        this.destroy$.complete();
    }
}
`;
}

function componentHtml(name) {
    const title = humanize(name);
    return `<div class="${name}-container">
    <div class="p-3">
        <div class="flex align-items-center justify-content-between mb-3">
            <h2 class="m-0">{{ "${title}" | translate }}</h2>
        </div>
        <p-card>
            <p>{{ "common.loading" | translate }}</p>
        </p-card>
    </div>
</div>
`;
}

function componentCss(name) {
    return `.${name}-container {
    padding: 0;
}
`;
}

function componentSpec(name) {
    const className = pascal(name) + "Component";
    return `import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { ${className} } from "./${name}.component";

describe("${className}", () => {
    let component: ${className};
    let fixture: ComponentFixture<${className}>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [${className}],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(${className});
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
`;
}

function serviceFile(name) {
    const className = pascal(name) + "Service";
    return `import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { ${pascal(name)} } from "../models/${name}.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class ${className} {

    private apiUrl = environment.apiUrl + "/${name}";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<${pascal(name)}[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<${pascal(name)}[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<${pascal(name)}> {
        return this.http.get<${pascal(name)}>(\`\${this.apiUrl}/\${id}\`);
    }

    create(data: Partial<${pascal(name)}>): Observable<${pascal(name)}> {
        return this.http.post<${pascal(name)}>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<${pascal(name)}>): Observable<${pascal(name)}> {
        return this.http.put<${pascal(name)}>(\`\${this.apiUrl}/\${id}\`, data);
    }

    patch(id: string | number, data: Partial<${pascal(name)}>): Observable<${pascal(name)}> {
        return this.http.patch<${pascal(name)}>(\`\${this.apiUrl}/\${id}\`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(\`\${this.apiUrl}/\${id}\`);
    }
}
`;
}

function modelFile(name) {
    const className = pascal(name);
    return `export interface ${className} {
    id: string | number;
    createdAt: string;
    updatedAt: string;
}

export interface ${className}ListResponse {
    data: ${className}[];
    total: number;
    page: number;
    limit: number;
}

export interface ${className}Filters {
    search?: string;
    page?: number;
    limit?: number;
    sortBy?: string;
    sortOrder?: "asc" | "desc";
}

export interface ${className}Form {
    id?: string | number;
}
`;
}

// ─── Generate a component (4 files) ──────────────────────────────────────────

function generateComponent(dir, name, selector) {
    const compDir = path.join(dir, name);
    write(path.join(compDir, `${name}.component.ts`), componentTs(name, selector));
    write(path.join(compDir, `${name}.component.html`), componentHtml(name));
    write(path.join(compDir, `${name}.component.css`), componentCss(name));
    write(path.join(compDir, `${name}.component.spec.ts`), componentSpec(name));
    componentCount++;
}

// ─── Generate a submodule ─────────────────────────────────────────────────────

function generateSubmodule(featureDir, subDef) {
    const subDir = path.join(featureDir, subDef.name);

    // Module file
    const components = subDef.components || [];
    write(
        path.join(subDir, `${subDef.name}.module.ts`),
        moduleFile(subDef.name, components, [], false)
    );
    moduleCount++;

    // Routing file
    const routes = components.length > 0
        ? [{ path: "", component: components[0] }]
        : [{ path: "", redirectTo: "/", pathMatch: "full" }];
    write(
        path.join(subDir, `${subDef.name}-routing.module.ts`),
        routingFile(subDef.name, routes)
    );
    moduleCount++;

    // Components
    for (const comp of components) {
        generateComponent(subDir, comp, "app-" + comp);
    }

    // Service
    write(
        path.join(subDir, `${subDef.name}.service.ts`),
        serviceFile(subDef.name)
    );
}

// ─── Generate a feature ────────────────────────────────────────────────────────

function generateFeature(featDef) {
    const featureDir = path.join(APP, "features", featDef.name);
    const name = featDef.name;
    const rootComponents = featDef.rootComponents || [];
    const submodules = featDef.submodules || [];

    // Root module file
    write(
        path.join(featureDir, `${name}.module.ts`),
        moduleFile(name, rootComponents, [], true)
    );
    moduleCount++;

    // Root routing module with lazy-loaded submodules
    const routes = [];
    if (rootComponents.length > 0) {
        routes.push({ path: "", component: rootComponents[0] });
    }
    for (const s of submodules) {
        routes.push({
            path: s.name,
            loadChildren: `./${s.name}/${s.name}.module`,
            module: s.name
        });
    }
    if (routes.length === 0) {
        routes.push({ path: "", redirectTo: "/", pathMatch: "full" });
    }
    write(
        path.join(featureDir, `${name}-routing.module.ts`),
        routingFile(name, routes)
    );
    moduleCount++;

    // Root components
    for (const comp of rootComponents) {
        generateComponent(featureDir, comp, "app-" + comp);
    }

    // Feature model
    write(path.join(featureDir, "models", `${name}.model.ts`), modelFile(name));

    // Feature service
    write(path.join(featureDir, "services", `${name}.service.ts`), serviceFile(name));

    // Submodules
    for (const s of submodules) {
        generateSubmodule(featureDir, s);
    }
}

// ─── Core Module ──────────────────────────────────────────────────────────────

function generateCore() {
    const coreDir = path.join(APP, "core");

    // Auth guard
    write(path.join(coreDir, "guards", "auth.guard.ts"), `import { Injectable } from "@angular/core";
import { CanActivate, Router } from "@angular/router";
import { AuthService } from "../services/auth.service";

@Injectable({ providedIn: "root" })
export class AuthGuard implements CanActivate {
    constructor(private authService: AuthService, private router: Router) {}

    canActivate(): boolean {
        if (this.authService.isAuthenticated()) {
            return true;
        }
        this.router.navigate(["/auth/login"]);
        return false;
    }
}
`);

    // Role guard
    write(path.join(coreDir, "guards", "role.guard.ts"), `import { Injectable } from "@angular/core";
import { CanActivate, ActivatedRouteSnapshot, Router } from "@angular/router";
import { AuthService } from "../services/auth.service";

@Injectable({ providedIn: "root" })
export class RoleGuard implements CanActivate {
    constructor(private authService: AuthService, private router: Router) {}

    canActivate(route: ActivatedRouteSnapshot): boolean {
        const requiredRoles: string[] = route.data["roles"] || [];
        const hasRole = requiredRoles.some(role => this.authService.hasRole(role));
        if (!hasRole) {
            this.router.navigate(["/403"]);
        }
        return hasRole;
    }
}
`);

    // Auth interceptor
    write(path.join(coreDir, "interceptors", "auth.interceptor.ts"), `import { Injectable } from "@angular/core";
import {
    HttpRequest, HttpHandler, HttpEvent, HttpInterceptor
} from "@angular/common/http";
import { Observable } from "rxjs";
import { AuthService } from "../services/auth.service";

@Injectable()
export class AuthInterceptor implements HttpInterceptor {
    constructor(private authService: AuthService) {}

    intercept(req: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {
        const token = this.authService.getToken();
        if (token) {
            req = req.clone({
                setHeaders: { Authorization: "Bearer " + token }
            });
        }
        return next.handle(req);
    }
}
`);

    // Error interceptor
    write(path.join(coreDir, "interceptors", "error.interceptor.ts"), `import { Injectable } from "@angular/core";
import {
    HttpRequest, HttpHandler, HttpEvent, HttpInterceptor, HttpErrorResponse
} from "@angular/common/http";
import { Observable, throwError } from "rxjs";
import { catchError } from "rxjs/operators";
import { Router } from "@angular/router";

@Injectable()
export class ErrorInterceptor implements HttpInterceptor {
    constructor(private router: Router) {}

    intercept(req: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {
        return next.handle(req).pipe(
            catchError((error: HttpErrorResponse) => {
                if (error.status === 401) {
                    this.router.navigate(["/auth/login"]);
                } else if (error.status === 403) {
                    this.router.navigate(["/403"]);
                } else if (error.status === 404) {
                    this.router.navigate(["/404"]);
                }
                return throwError(() => error);
            })
        );
    }
}
`);

    // Auth service
    write(path.join(coreDir, "services", "auth.service.ts"), `import { Injectable } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { Observable, BehaviorSubject } from "rxjs";
import { tap } from "rxjs/operators";
import { environment } from "@environments/environment";

export interface AuthUser {
    id: string;
    email: string;
    name: string;
    roles: string[];
    permissions: string[];
}

export interface LoginRequest {
    email: string;
    password: string;
}

export interface LoginResponse {
    token: string;
    refreshToken: string;
    user: AuthUser;
}

@Injectable({ providedIn: "root" })
export class AuthService {

    private readonly TOKEN_KEY = "auth_token";
    private readonly USER_KEY = "auth_user";

    private currentUser$ = new BehaviorSubject<AuthUser | null>(this.getStoredUser());

    readonly user$ = this.currentUser$.asObservable();

    constructor(private http: HttpClient) {}

    login(credentials: LoginRequest): Observable<LoginResponse> {
        return this.http.post<LoginResponse>(environment.apiUrl + "/auth/login", credentials).pipe(
            tap(res => {
                localStorage.setItem(this.TOKEN_KEY, res.token);
                localStorage.setItem(this.USER_KEY, JSON.stringify(res.user));
                this.currentUser$.next(res.user);
            })
        );
    }

    logout(): void {
        localStorage.removeItem(this.TOKEN_KEY);
        localStorage.removeItem(this.USER_KEY);
        this.currentUser$.next(null);
    }

    getToken(): string | null {
        return localStorage.getItem(this.TOKEN_KEY);
    }

    isAuthenticated(): boolean {
        return !!this.getToken();
    }

    hasRole(role: string): boolean {
        return this.currentUser$.value?.roles.includes(role) ?? false;
    }

    hasPermission(permission: string): boolean {
        return this.currentUser$.value?.permissions.includes(permission) ?? false;
    }

    getCurrentUser(): AuthUser | null {
        return this.currentUser$.value;
    }

    private getStoredUser(): AuthUser | null {
        try {
            const raw = localStorage.getItem(this.USER_KEY);
            return raw ? JSON.parse(raw) : null;
        } catch {
            return null;
        }
    }
}
`);

    // Notification service
    write(path.join(coreDir, "services", "notification.service.ts"), `import { Injectable } from "@angular/core";
import { MessageService } from "primeng/api";

@Injectable({ providedIn: "root" })
export class NotificationService {

    constructor(private messageService: MessageService) {}

    success(detail: string, summary = "Success"): void {
        this.messageService.add({ severity: "success", summary, detail, life: 3000 });
    }

    error(detail: string, summary = "Error"): void {
        this.messageService.add({ severity: "error", summary, detail, life: 5000 });
    }

    warn(detail: string, summary = "Warning"): void {
        this.messageService.add({ severity: "warn", summary, detail, life: 4000 });
    }

    info(detail: string, summary = "Info"): void {
        this.messageService.add({ severity: "info", summary, detail, life: 3000 });
    }
}
`);

    // Base list component
    write(path.join(coreDir, "base", "base-list.component.ts"), `import { Directive, OnDestroy, OnInit } from "@angular/core";
import { Subject } from "rxjs";

@Directive()
export abstract class BaseListComponent implements OnInit, OnDestroy {

    loading = false;
    items: unknown[] = [];
    total = 0;
    page = 0;
    limit = 25;

    protected destroy$ = new Subject<void>();

    ngOnInit(): void {
        this.load();
    }

    ngOnDestroy(): void {
        this.destroy$.next();
        this.destroy$.complete();
    }

    abstract load(): void;

    onPageChange(event: { first: number; rows: number }): void {
        this.page = Math.floor(event.first / event.rows);
        this.limit = event.rows;
        this.load();
    }
}
`);

    // Base form component
    write(path.join(coreDir, "base", "base-form.component.ts"), `import { Directive, OnDestroy } from "@angular/core";
import { FormGroup } from "@angular/forms";
import { Subject } from "rxjs";

@Directive()
export abstract class BaseFormComponent implements OnDestroy {

    form!: FormGroup;
    loading = false;
    isEditMode = false;

    protected destroy$ = new Subject<void>();

    ngOnDestroy(): void {
        this.destroy$.next();
        this.destroy$.complete();
    }

    get isFormValid(): boolean {
        return this.form?.valid ?? false;
    }

    abstract initForm(): void;
    abstract onSubmit(): void;
}
`);

    // Core module
    write(path.join(coreDir, "core.module.ts"), `import { NgModule, Optional, SkipSelf } from "@angular/core";
import { CommonModule } from "@angular/common";
import { HTTP_INTERCEPTORS, HttpClientModule } from "@angular/common/http";
import { AuthInterceptor } from "./interceptors/auth.interceptor";
import { ErrorInterceptor } from "./interceptors/error.interceptor";
import { MessageService, ConfirmationService } from "primeng/api";

@NgModule({
    imports: [
        CommonModule,
        HttpClientModule
    ],
    providers: [
        MessageService,
        ConfirmationService,
        { provide: HTTP_INTERCEPTORS, useClass: AuthInterceptor, multi: true },
        { provide: HTTP_INTERCEPTORS, useClass: ErrorInterceptor, multi: true }
    ]
})
export class CoreModule {
    constructor(@Optional() @SkipSelf() parent: CoreModule) {
        if (parent) {
            throw new Error("CoreModule is already loaded. Import it only in AppModule.");
        }
    }
}
`);
    moduleCount++;
}

// ─── Shared Module ────────────────────────────────────────────────────────────

function generateShared() {
    const sharedDir = path.join(APP, "shared");

    const sharedUiComponents = [
        "page-header",
        "data-table",
        "search-input",
        "confirm-dialog",
        "empty-state",
        "loading-overlay",
        "status-badge",
        "action-menu",
        "breadcrumb-nav",
        "file-upload",
        "date-display",
        "currency-display",
        "pagination-bar",
        "filter-toolbar",
        "detail-panel",
        "form-field-error",
        "avatar-display",
        "copy-to-clipboard",
        "expandable-panel",
        "info-tooltip"
    ];

    const sharedFormComponents = [
        "autocomplete-field",
        "rich-text-editor",
        "date-range-picker",
        "multi-select-field",
        "image-upload-field"
    ];

    const sharedLayoutComponents = [
        "app-layout",
        "top-navbar",
        "side-navigation",
        "page-content",
        "breadcrumb-bar",
        "footer-bar"
    ];

    // Shared UI module
    for (const comp of sharedUiComponents) {
        generateComponent(path.join(sharedDir, "ui", "components"), comp, "app-" + comp);
    }
    write(path.join(sharedDir, "ui", "shared-ui.module.ts"), moduleFile("shared-ui", sharedUiComponents, [], false));
    moduleCount++;

    // Shared forms module
    for (const comp of sharedFormComponents) {
        generateComponent(path.join(sharedDir, "forms", "components"), comp, "app-" + comp);
    }
    write(path.join(sharedDir, "forms", "shared-forms.module.ts"), moduleFile("shared-forms", sharedFormComponents, [], false));
    moduleCount++;

    // Shared layout module
    for (const comp of sharedLayoutComponents) {
        generateComponent(path.join(sharedDir, "layout", "components"), comp, "app-" + comp);
    }
    write(path.join(sharedDir, "layout", "shared-layout.module.ts"), moduleFile("shared-layout", sharedLayoutComponents, [], false));
    moduleCount++;

    // Pipes
    write(path.join(sharedDir, "pipes", "truncate.pipe.ts"), `import { Pipe, PipeTransform } from "@angular/core";

@Pipe({ name: "truncate" })
export class TruncatePipe implements PipeTransform {
    transform(value: string, limit = 50, trail = "..."): string {
        if (!value) return "";
        return value.length > limit ? value.substring(0, limit) + trail : value;
    }
}
`);

    write(path.join(sharedDir, "pipes", "safe-html.pipe.ts"), `import { Pipe, PipeTransform } from "@angular/core";
import { DomSanitizer, SafeHtml } from "@angular/platform-browser";

@Pipe({ name: "safeHtml" })
export class SafeHtmlPipe implements PipeTransform {
    constructor(private sanitizer: DomSanitizer) {}
    transform(value: string): SafeHtml {
        return this.sanitizer.bypassSecurityTrustHtml(value);
    }
}
`);

    write(path.join(sharedDir, "pipes", "moment-format.pipe.ts"), `import { Pipe, PipeTransform } from "@angular/core";
import * as moment from "moment";

@Pipe({ name: "momentFormat" })
export class MomentFormatPipe implements PipeTransform {
    transform(value: string | Date | null, format = "DD.MM.YYYY HH:mm"): string {
        if (!value) return "";
        return moment(value).format(format);
    }
}
`);

    // Directives
    write(path.join(sharedDir, "directives", "click-outside.directive.ts"), `import { Directive, ElementRef, EventEmitter, HostListener, Output } from "@angular/core";

@Directive({ selector: "[appClickOutside]" })
export class ClickOutsideDirective {
    @Output() appClickOutside = new EventEmitter<void>();

    constructor(private el: ElementRef) {}

    @HostListener("document:click", ["$event.target"])
    onClick(target: HTMLElement): void {
        if (!this.el.nativeElement.contains(target)) {
            this.appClickOutside.emit();
        }
    }
}
`);

    write(path.join(sharedDir, "directives", "has-permission.directive.ts"), `import { Directive, Input, OnInit, TemplateRef, ViewContainerRef } from "@angular/core";
import { AuthService } from "@core/services/auth.service";

@Directive({ selector: "[appHasPermission]" })
export class HasPermissionDirective implements OnInit {
    @Input("appHasPermission") permission!: string;

    constructor(
        private templateRef: TemplateRef<unknown>,
        private viewContainer: ViewContainerRef,
        private authService: AuthService
    ) {}

    ngOnInit(): void {
        if (this.authService.hasPermission(this.permission)) {
            this.viewContainer.createEmbeddedView(this.templateRef);
        } else {
            this.viewContainer.clear();
        }
    }
}
`);

    // Shared module
    write(path.join(sharedDir, "shared.module.ts"), `import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { RouterModule } from "@angular/router";
import { TranslateModule } from "@ngx-translate/core";
import { SharedUiModule } from "./ui/shared-ui.module";
import { SharedFormsModule } from "./forms/shared-forms.module";
import { SharedLayoutModule } from "./layout/shared-layout.module";
import { TruncatePipe } from "./pipes/truncate.pipe";
import { SafeHtmlPipe } from "./pipes/safe-html.pipe";
import { MomentFormatPipe } from "./pipes/moment-format.pipe";
import { ClickOutsideDirective } from "./directives/click-outside.directive";
import { HasPermissionDirective } from "./directives/has-permission.directive";

@NgModule({
    declarations: [
        TruncatePipe,
        SafeHtmlPipe,
        MomentFormatPipe,
        ClickOutsideDirective,
        HasPermissionDirective
    ],
    imports: [
        CommonModule,
        FormsModule,
        ReactiveFormsModule,
        RouterModule,
        TranslateModule,
        SharedUiModule,
        SharedFormsModule,
        SharedLayoutModule
    ],
    exports: [
        CommonModule,
        FormsModule,
        ReactiveFormsModule,
        RouterModule,
        TranslateModule,
        SharedUiModule,
        SharedFormsModule,
        SharedLayoutModule,
        TruncatePipe,
        SafeHtmlPipe,
        MomentFormatPipe,
        ClickOutsideDirective,
        HasPermissionDirective
    ]
})
export class SharedModule {}
`);
    moduleCount++;
}

// ─── Environment Files ────────────────────────────────────────────────────────

function generateEnvironments() {
    const envDir = path.join(SRC, "environments");
    write(path.join(envDir, "environment.ts"), `export const environment = {
    production: false,
    apiUrl: "http://localhost:8080/api/v1",
    wsUrl: "ws://localhost:8080/ws",
    appVersion: "1.0.0",
    defaultLanguage: "en",
    supportedLanguages: ["en", "ru"],
    pageSize: 25,
    maxFileSize: 10 * 1024 * 1024
};
`);
    write(path.join(envDir, "environment.prod.ts"), `export const environment = {
    production: true,
    apiUrl: "/api/v1",
    wsUrl: "/ws",
    appVersion: "1.0.0",
    defaultLanguage: "en",
    supportedLanguages: ["en", "ru"],
    pageSize: 25,
    maxFileSize: 10 * 1024 * 1024
};
`);
}

// ─── App Module & Routing ─────────────────────────────────────────────────────

function generateAppModule() {
    const lazyRoutes = FEATURES.map(f =>
        `        {\n            path: "${f.name}",\n            loadChildren: () => import("./features/${f.name}/${f.name}.module").then(m => m.${pascal(f.name)}Module)\n        }`
    ).join(",\n");

    write(path.join(APP, "app-routing.module.ts"), `import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { AuthGuard } from "./core/guards/auth.guard";

const routes: Routes = [
    {
        path: "auth",
        loadChildren: () => import("./features/auth/auth.module").then(m => m.AuthModule)
    },
    {
        path: "",
        canActivate: [AuthGuard],
        children: [
            { path: "", redirectTo: "dashboard", pathMatch: "full" },
${lazyRoutes}
        ]
    },
    { path: "**", redirectTo: "dashboard" }
];

@NgModule({
    imports: [RouterModule.forRoot(routes, { scrollPositionRestoration: "enabled" })],
    exports: [RouterModule]
})
export class AppRoutingModule {}
`);

    write(path.join(APP, "app.module.ts"), `import { NgModule } from "@angular/core";
import { BrowserModule } from "@angular/platform-browser";
import { BrowserAnimationsModule } from "@angular/platform-browser/animations";
import { HttpClientModule, HttpClient } from "@angular/common/http";
import { TranslateModule, TranslateLoader } from "@ngx-translate/core";
import { TranslateHttpLoader } from "@ngx-translate/http-loader";
import { ToastModule } from "primeng/toast";
import { ConfirmDialogModule } from "primeng/confirmdialog";

import { AppRoutingModule } from "./app-routing.module";
import { AppComponent } from "./app.component";
import { CoreModule } from "./core/core.module";
import { SharedModule } from "./shared/shared.module";

export function HttpLoaderFactory(http: HttpClient): TranslateHttpLoader {
    return new TranslateHttpLoader(http, "./assets/i18n/", ".json");
}

@NgModule({
    declarations: [
        AppComponent
    ],
    imports: [
        BrowserModule,
        BrowserAnimationsModule,
        HttpClientModule,
        TranslateModule.forRoot({
            defaultLanguage: "en",
            loader: {
                provide: TranslateLoader,
                useFactory: HttpLoaderFactory,
                deps: [HttpClient]
            }
        }),
        ToastModule,
        ConfirmDialogModule,
        CoreModule,
        SharedModule,
        AppRoutingModule
    ],
    bootstrap: [AppComponent]
})
export class AppModule {}
`);
}

// ─── App Component ────────────────────────────────────────────────────────────

function generateAppComponent() {
    write(path.join(APP, "app.component.ts"), `import { Component, OnInit } from "@angular/core";
import { TranslateService } from "@ngx-translate/core";
import { PrimeNG } from "primeng/config";

@Component({
    selector: "app-root",
    templateUrl: "./app.component.html",
    styleUrls: ["./app.component.css"]
})
export class AppComponent implements OnInit {

    constructor(
        private translate: TranslateService,
        private primeng: PrimeNG
    ) {}

    ngOnInit(): void {
        this.translate.setDefaultLang("en");
        this.translate.use("en");
        this.primeng.ripple.set(true);
    }
}
`);

    write(path.join(APP, "app.component.html"), `<p-toast position="top-right"></p-toast>
<p-confirmDialog></p-confirmDialog>
<router-outlet></router-outlet>
`);

    write(path.join(APP, "app.component.css"), `/* Global app styles */
`);
}

// ─── Global Styles ────────────────────────────────────────────────────────────

function generateStyles() {
    write(path.join(SRC, "styles.css"), `/* PrimeNG Themes */
@import "primeng/resources/themes/lara-light-blue/theme.css";
@import "primeng/resources/primeng.css";

/* Global layout */
* {
    box-sizing: border-box;
}

body {
    margin: 0;
    padding: 0;
    font-family: "Roboto", "Fira Sans", sans-serif;
    font-size: 14px;
    color: #333;
    background-color: #f4f6f9;
}

h1, h2, h3, h4, h5, h6 {
    margin: 0 0 8px;
    font-weight: 600;
}

a {
    color: #007bff;
    text-decoration: none;
}

a:hover {
    text-decoration: underline;
}

.page-container {
    padding: 24px;
}

.card-shadow {
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
}

.text-muted {
    color: #6c757d;
}

.full-width {
    width: 100%;
}
`);

    // i18n files
    const i18nDir = path.join(SRC, "assets", "i18n");
    write(path.join(i18nDir, "en.json"), JSON.stringify({
        common: {
            loading: "Loading...",
            save: "Save",
            cancel: "Cancel",
            delete: "Delete",
            edit: "Edit",
            create: "Create",
            search: "Search",
            filter: "Filter",
            reset: "Reset",
            confirm: "Confirm",
            yes: "Yes",
            no: "No",
            actions: "Actions",
            status: "Status",
            name: "Name",
            description: "Description",
            createdAt: "Created At",
            updatedAt: "Updated At",
            total: "Total",
            noData: "No data available"
        },
        auth: {
            login: "Login",
            logout: "Logout",
            register: "Register",
            email: "Email",
            password: "Password",
            forgotPassword: "Forgot password?",
            signIn: "Sign In"
        },
        dashboard: { title: "Dashboard" },
        users: { title: "Users" },
        products: { title: "Products" },
        orders: { title: "Orders" },
        customers: { title: "Customers" }
    }, null, 4));

    write(path.join(i18nDir, "ru.json"), JSON.stringify({
        common: {
            loading: "Загрузка...",
            save: "Сохранить",
            cancel: "Отмена",
            delete: "Удалить",
            edit: "Редактировать",
            create: "Создать",
            search: "Поиск",
            filter: "Фильтр",
            reset: "Сбросить",
            confirm: "Подтвердить",
            yes: "Да",
            no: "Нет",
            actions: "Действия",
            status: "Статус",
            name: "Название",
            description: "Описание",
            createdAt: "Дата создания",
            updatedAt: "Дата обновления",
            total: "Всего",
            noData: "Нет данных"
        },
        auth: {
            login: "Войти",
            logout: "Выйти",
            register: "Регистрация",
            email: "Email",
            password: "Пароль",
            forgotPassword: "Забыли пароль?",
            signIn: "Войти"
        },
        dashboard: { title: "Дашборд" },
        users: { title: "Пользователи" },
        products: { title: "Продукты" },
        orders: { title: "Заказы" },
        customers: { title: "Клиенты" }
    }, null, 4));
}

// ─── angular.json & tsconfig.app ─────────────────────────────────────────────

function updateAngularJson() {
    const angularJsonPath = path.join(PROJECT_ROOT, "angular.json");
    const angularJson = JSON.parse(fs.readFileSync(angularJsonPath, "utf8"));

    const projectName = "nexus-platform";
    const proj = angularJson.projects[projectName];
    if (proj && proj.architect && proj.architect.build && proj.architect.build.options) {
        const opts = proj.architect.build.options;
        opts.styles = [
            "src/styles.css",
            "node_modules/primeicons/primeicons.css",
            "node_modules/primeflex/primeflex.min.css"
        ];
        // Add proxy config to serve
        if (proj.architect.serve) {
            proj.architect.serve.options = proj.architect.serve.options || {};
            proj.architect.serve.options.proxyConfig = "proxy.conf.json";
        }
    }

    fs.writeFileSync(angularJsonPath, JSON.stringify(angularJson, null, 2), "utf8");
}

// ─── tsconfig.app.json update ────────────────────────────────────────────────

function updateTsconfigApp() {
    const tsconfigAppPath = path.join(PROJECT_ROOT, "tsconfig.app.json");
    const existing = JSON.parse(fs.readFileSync(tsconfigAppPath, "utf8"));
    existing.compilerOptions = existing.compilerOptions || {};
    existing.compilerOptions.paths = {
        "@core/*": ["app/core/*"],
        "@shared/*": ["app/shared/*"],
        "@features/*": ["app/features/*"],
        "@environments/*": ["environments/*"],
        "@common/*": ["common/*"]
    };
    existing.compilerOptions.baseUrl = "src";
    fs.writeFileSync(tsconfigAppPath, JSON.stringify(existing, null, 2), "utf8");
}

// ─── Main ─────────────────────────────────────────────────────────────────────

console.log("Generating NexusPlatform structure...\n");

generateEnvironments();
generateCore();
generateShared();
generateAppModule();
generateAppComponent();
generateStyles();

for (const f of FEATURES) {
    process.stdout.write(`  Feature: ${f.name} `);
    generateFeature(f);
    console.log(`✓`);
}

try {
    updateAngularJson();
    updateTsconfigApp();
} catch (e) {
    console.warn("Warning: Could not update angular.json / tsconfig.app.json:", e.message);
}

console.log("\n─────────────────────────────────────────");
console.log(`Files created:      ${fileCount}`);
console.log(`Modules generated:  ${moduleCount}`);
console.log(`Components created: ${componentCount}`);
console.log("─────────────────────────────────────────");
console.log("Done!");
