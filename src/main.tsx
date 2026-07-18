import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import AppLayout from './App.tsx'
import { createBrowserRouter, RouterProvider } from 'react-router'
import HomeLayout from './Home.tsx'
import { ProductList, ProductsLayout, ProductUniqueLayout } from './Products.tsx'
import { SellingList, SellingsLayout, SellingUniqueLayout } from './Sellings.tsx'
import { TransactionsLayout } from './Transactions.tsx'
import { BillingList, BillingsLayout, BillingUniqueLayout } from './Billings.tsx'
import { StoreLayout } from './Store.tsx'

import type { Store } from './models/stores.ts'
import { getProductInfo, getSellingInfo, getStoreInfo, getTransactionInfo, getBillingInfo, getAllProducts, getAllSellings, getAllTransactions, getAllBillings, getAllStores } from './dummy_info.ts'

const router = createBrowserRouter([
  {
    path: "/",
    Component: AppLayout,
    children: [
      {
        loader: async () => {
        return getAllStores()
        },
        index: true, Component: HomeLayout
      },
      {
        path:"products",
        Component: ProductsLayout,
        children: [
          {
            loader: async () => {
            let Products = getAllProducts()
            return Products
            },
            index: true, Component: ProductList
          },
          {
            path: ":productId",
            Component: ProductUniqueLayout,
            loader: async ({ params }) => {
              let productId = params.productId;
              return getProductInfo(productId!)
            },
          }
        ]
      },
      {
        path:"sellings",
        Component: SellingsLayout,
        
        children: [
          {
            index: true, Component: SellingList,
            loader: async () => {
              let Sellings = getAllSellings()

              return Sellings
            },
          },
          {
            path: ":SellingId",
            loader: async ({ params }) => {
              let SellingId = params.SellingId;

              return getSellingInfo(SellingId!)
            },
            Component: SellingUniqueLayout
          }
        ]
      },
      {
        path:"transactions",
        Component: TransactionsLayout,
        loader: async () => {
          let Transactions = getAllTransactions()

          return Transactions
        },
        children: [
          {
            path: ":TransactionId",
            loader: async ({ params }) => {
              let TransactionId = params.TransactionId;
              return getTransactionInfo(TransactionId!)
            }
          }
        ]
      },
      {
        path:"billings",
        Component: BillingsLayout,
        children: [
          {
            index: true, Component: BillingList,
            loader: async () => {
              let billings = getAllBillings()

              return billings
            }
          },
          {
            path: ":billingId",
            Component: BillingUniqueLayout,
            loader: async ({ params }) => {
              let billingId = params.billingId;
              console.log(getBillingInfo(billingId!))
              return getBillingInfo(billingId!)
            }
          }
        ]
      },
      {
        path:"stores/:storeId",
        loader: async ({ params }) => {
          let storeId = params.storeId;
          
            
          let storeInfo: Store | null = getStoreInfo(storeId!)

          return storeInfo || null
        },
        Component: StoreLayout
      }
    ]
  }
])

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
