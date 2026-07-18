import type { Billing } from "./models/billings";
import type { Product } from "./models/products";
import type { Selling } from "./models/sellings";
import type { Snapshot } from "./models/snapshots";
import type { Store } from "./models/stores";
import type { Transaction } from "./models/transactions";

const parseDate = (date: Date) => {
    const year = date.getFullYear();
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    const day = date.getDate().toString().padStart(2, '0');
    return `${year}-${month}-${day}`;
}

const stores: Store[] = [
    {
        id: "1", 
        name: "Los Maracuchos", 
        tax_doc: "J-12345678-9", 
        phone_number: "1234567890", 
        address: {
            region: "Zulia", 
            city: "Maracaibo", 
            country_code: "VE"
        }
    },
    {
        id: "2", 
        name: "Venecolandia", 
        tax_doc: "J-12345677-9", 
        phone_number: "1234567891", 
        address: {
            region: "Zulia", 
            city: "Maracaibo", 
            country_code: "VE"
        }
    }
]

const products: Product[] = [
    {
        store_id: "1", 
        id: "2",
        name: "Ketchup",
        brand: "Heinz",
        description: "Ketchup de medio litro",
        descriptors: {
            "color": "rojo"
        },
        code: "123456788",
        life_cicle: {
            production: parseDate(new Date(2025, 6, 17)), 
            expiration: parseDate(new Date(2025, 6, 28))
        },
        quantity: 20,
        measurement: {
            singular: "unidad",
            plural: "unidades"
        },
        tags: ["salsa", "comida"]
    },
    {
        store_id: "1", 
        id: "1",
        name: "Mayonesa",
        brand: "Mavesa",
        description: "Mayonesa de medio litro",
        descriptors: {
            "color": "amarillo"
        },
        code: "123456789",
        life_cicle: {
            production: parseDate(new Date(2025, 6, 17)), 
            expiration: parseDate(new Date(2025, 6, 27))
        },
        quantity: 20,
        measurement: {
            singular: "unidad",
            plural: "unidades"
        },
        tags: ["salsa", "comida"]
    }
]

const sellings: Selling[] = [
    {
        total: 10, 
        description: "Venta de mayonesa", 
        product: {
            quantity: 2, 
            price_per_unit: 5, 
            product_id: "1", 
            currency: "VES"
        }, 
        transaction_id: "1", 
        id: "1",
        currency: "VES",
        created_at: parseDate(new Date(2025, 11, 29, 15, 30, 29))
    },
    {
        total: 15, 
        description: "Venta de ketchup", 
        product: {
            quantity: 3, 
            price_per_unit: 5, 
            product_id: "1", 
            currency: "VES"
        }, 
        transaction_id: "1", 
        id: "2",
        currency: "VES",
        created_at: parseDate(new Date(2025, 11, 29, 15, 30, 31))
    }
]

const billings: Billing[] = [
    {
        total: 6000, 
        description: "General billing for the store stock", 
        transaction_id: "2", 
        id: "1",
        created_at: parseDate(new Date(2026, 2, 10, 8, 26, 12)),
        currency: "VES"
    }
]

const snapshots: Snapshot[] = [
    {
        production_cost: 3, 
        selling_cost: 5,
        currency: "VES", 
        product_id: "1",
        store_id: "1", 
        id: "1",
        created_at: parseDate(new Date(2024, 5, 1))
    },
    {
        production_cost: 3, 
        selling_cost: 5,
        currency: "VES", 
        product_id: "2",
        store_id: "1", 
        id: "2",
        created_at: parseDate(new Date(2024, 5, 1))
    },
    {
        production_cost: 3, 
        selling_cost: 5,
        currency: "VES", 
        product_id: "1",
        store_id: "1", 
        id: "3",
        created_at: parseDate(new Date(2025, 5, 1))
    }
]

const transactions: Transaction[] = [
    {
        balance: 25, 
        description: "Venta de mayonesa y ketchup", 
        currency: "VES", 
        store_id: "1", 
        id: "1",
        created_at: parseDate(new Date(2025, 11, 29, 15, 30, 40))
    },
    {
        balance: -6000, 
        description: "General billing for the store stock", 
        currency: "VES", 
        store_id: "1", 
        id: "2",
        created_at: parseDate(new Date(2026, 2, 10, 8, 26, 12))
    }
]

export const getStoreInfo = (store_id: string) => {
    return stores.find(store => store.id === store_id) || null;
}

export const getProductInfo = (product_id: string) => {
    return products.find(product => product.id === product_id) || null;
}

export const getSellingInfo = (selling_id: string) => {
    return sellings.find(selling => selling.id === selling_id) || null;
}

export const getBillingInfo = (billing_id: string) => {
    return billings.find(billing => billing.id === billing_id) || null;
}

export const getSnapshotInfo = (snapshot_id: string) => {
    return snapshots.find(snapshot => snapshot.id === snapshot_id) || null;
}

export const getTransactionInfo = (transaction_id: string) => {
    return transactions.find(transaction => transaction.id === transaction_id) || null;
}

export const getAllStores = () => {
    return stores;
}

export const getAllProducts = () => {
    return products;
}

export const getAllSellings = () => {
    return sellings;
}

export const getAllBillings = () => {
    return billings;
}

export const getAllSnapshots = () => {
    return snapshots;
}

export const getAllTransactions = () => {
    return transactions;
}