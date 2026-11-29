import { Component, onMounted, onWillUnmount, useState } from "@odoo/owl";
import { _t } from "@web/core/l10n/translation";
import { useBus, useService } from "@web/core/utils/hooks";
import { sidebarState, toggleSidebar } from "./sidebar_state";

/**
 * Left navigation sidebar of the web client.
 *
 * Lists the apps (menu service); the menus of the current app stay in the
 * navbar, as in the native web client. On desktop it can be collapsed into a
 * rail of app icons. On small screens it is an off-canvas panel opened from
 * the navbar.
 */
export class GloobalSidebar extends Component {
    static template = "gloobal_backend_sidebar.Sidebar";
    static props = {};

    setup() {
        this.menuService = useService("menu");
        this.pwa = useService("pwa");
        this.ui = useState(useService("ui"));
        this.sidebar = useState(sidebarState);

        // the menu service is not reactive in Odoo 19: re-render on app change
        useBus(this.env.bus, "MENUS:APP-CHANGED", () => this.render());

        onMounted(() => document.body.classList.add("o_gloobal_has_sidebar"));
        onWillUnmount(() => document.body.classList.remove("o_gloobal_has_sidebar"));
    }

    get apps() {
        const currentApp = this.menuService.getCurrentApp();
        if (this.pwa.isScopedApp) {
            return currentApp ? [currentApp] : [];
        }
        return this.menuService.getApps();
    }

    get currentApp() {
        return this.menuService.getCurrentApp();
    }

    get isCollapsed() {
        return !this.ui.isSmall && this.sidebar.collapsed;
    }

    get isOpen() {
        return this.ui.isSmall ? this.sidebar.mobileOpen : true;
    }

    get collapseLabel() {
        return this.isCollapsed ? _t("Expand menu") : _t("Collapse menu");
    }

    isCurrent(app) {
        return this.currentApp?.id === app.id;
    }

    appIcon(app) {
        if (app.webIconData) {
            return { image: app.webIconData };
        }
        if (app.webIcon) {
            const [iconClass, iconColor] = app.webIcon.split(",");
            return { iconClass, iconColor };
        }
        return {};
    }

    getMenuItemHref(menu) {
        const url = `/odoo/${menu.actionPath || "action-" + menu.actionID}`;
        const mode = this.env.debug;
        return mode ? `${url}?debug=${mode}` : url;
    }

    async onAppClick(ev, app) {
        // ctrl/cmd-click is left to the browser (see WebClient.onGlobalClick)
        ev.preventDefault();
        this.sidebar.mobileOpen = false;
        await this.menuService.selectMenu(app);
    }

    toggle() {
        toggleSidebar(this.ui.isSmall);
    }

    close() {
        this.sidebar.mobileOpen = false;
    }
}
