import SidebarComponent from "./components/sidebar.component";
import FooterComponent from "./components/footer.component";
import Page from "./page";
import { $ } from '@wdio/globals'

class InventoryPage extends Page {

    constructor() {
        super();
        this.sidebar = new SidebarComponent();
        this.footer = new FooterComponent();
    }

    get title() { return $('[data-test="title"]') }
    get cartLink() { return $('a[data-test="shopping-cart-link"]') }
    get cartBadge() { return $('span[data-test="shopping-cart-badge"]') }


    async addProductToCartByName(name) {
        const normalized = name.toLowerCase().replaceAll(' ', '-');
        const selector = `[data-test="add-to-cart-${normalized}"]`;

        const button = await $(selector);
        if (!(await button.isExisting())) {
            throw new Error(`Add to cart button for "${name}" not found`);
        }

        await button.click();
    }

    async openCart() {
        await this.cartLink.click()
    }
}

export default new InventoryPage();