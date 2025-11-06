import { expect } from '@wdio/globals';
import LoginPage from '../pageobjects/login.page.js';
import InventoryPage from '../pageobjects/inventory.page.js';
import CartPage from '../pageobjects/cart.page.js';

describe('Products', () => {
    const userName = 'standard_user';
    const password = 'secret_sauce';
    const inventoryTitle = 'Products';

    const SORT_OPTIONS = {
        NAME_ASC: 'Name (A to Z)',
        NAME_DESC: 'Name (Z to A)',
        PRICE_ASC: 'Price (low to high)',
        PRICE_DESC: 'Price (high to low)',
    };

    beforeEach(async () => {
        await LoginPage.open();
        await LoginPage.login(userName, password);
        await expect(InventoryPage.title).toHaveText(inventoryTitle, { message: 'User should be redirected to Products page' });
    });

    it('[ID 6] Sorting. Name (A → Z)', async () => {
        await InventoryPage.chooseSort(SORT_OPTIONS.NAME_ASC);

        const names = await InventoryPage.getProductNames();
        const sortedNames = names.toSorted();

        expect(names).toEqual(sortedNames, { message: 'Products should be sorted alphabetically (A → Z)' });
    });

    it('[ID 6] Sorting. Name (Z → A)', async () => {
        await InventoryPage.chooseSort(SORT_OPTIONS.NAME_DESC);

        const names = await InventoryPage.getProductNames();
        const sortedNames = names.toSorted().reverse();

        expect(names).toEqual(sortedNames, { message: 'Products should be sorted alphabetically (Z → A)' });
    });

    it('[ID 6] Sorting. Price (low → high)', async () => {
        await InventoryPage.chooseSort(SORT_OPTIONS.PRICE_ASC);

        const prices = await InventoryPage.getProductPrices();
        const sortedPrices = prices.toSorted((a, b) => a - b);

        expect(prices).toEqual(sortedPrices, { message: 'Products should be sorted by price from low to high' });
    });

    it('[ID 6] Sorting. Price (high → low)', async () => {
        await InventoryPage.chooseSort(SORT_OPTIONS.PRICE_DESC);

        const prices = await InventoryPage.getProductPrices();
        const sortedPrices = prices.toSorted((a, b) => b - a);

        expect(prices).toEqual(sortedPrices, { message: 'Products should be sorted by price from high to low' });
    });
});