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

    get title() { return $('span[data-test="title"]') }
    get cartLink() { return $('a[data-test="shopping-cart-link"]') }
    get cartBadge() { return $('span[data-test="shopping-cart-badge"]') }
    get sortSelect() { return $('select[data-test="product-sort-container"]') }

    get items() { return $$('[data-test="inventory-item"]'); }


    async openCart() {
        await this.cartLink.click()
    }

    async getItemsCount() {
        return (await this.items).length;
    }

    async addProductToCartByName(name) {
        const normalized = name.toLowerCase().replaceAll(' ', '-');
        const selector = `[data-test="add-to-cart-${normalized}"]`;

        const button = await $(selector);
        if (!(await button.isExisting())) {
            throw new Error(`Add to cart button for "${name}" not found`);
        }

        await button.click();
    }

    async getPriceByName(name) {
        const items = await this.items;
        for (const item of items) {
            const title = await (await item.$('[data-test="inventory-item-name"]')).getText();
            if (title.trim() === name) {
                const priceText = await (await item.$('[data-test="inventory-item-price"]')).getText();
                return parseFloat(priceText.replace(/[^0-9.]/g, '')); // 
            }
        }
        throw new Error(`Product "${name}" not found`);
    }

    async chooseSort(optionText) {
        await this.sortSelect.selectByVisibleText(optionText);
    }

    async getProductNames() {
        const items = await this.items;
        const names = [];
        for (const item of items) {
            const name = await item.$('[data-test="inventory-item-name"]').getText();
            names.push(name);
        }
        return names;
    }

    async getProductPrices() {
        const items = await this.items;
        const prices = [];
        for (const item of items) {
            const priceText = await item.$('[data-test="inventory-item-price"]').getText();
            prices.push(parseFloat(priceText.replace('$', '')));
        }
        return prices;
    }
}

export default new InventoryPage();