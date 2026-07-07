import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import AppLayout from './App.tsx'
import { createBrowserRouter, RouterProvider } from 'react-router'
import HomeLayout from './Home.tsx'
import { ProductsLayout } from './Products.tsx'
import { SellingsLayout } from './Sellings.tsx'
import { TransactionsLayout } from './Transactions.tsx'
import { BillingsLayout } from './Billings.tsx'
import { StoreLayout } from './Store.tsx'

import type { Store } from './models/stores.ts'

const router = createBrowserRouter([
  {
    path: "/",
    Component: AppLayout,
    children: [
      {
        index: true, Component: HomeLayout
      },
      {
        path:"products",
        Component: ProductsLayout,
        loader: async () => {
          const getProducts = async () => []

          let Products = await getProducts()

          return Products
        },
        children: [
          {
            path: ":ProductId",
            loader: async ({ params }) => {
              let ProductId = params.ProductId;
              const getProductInfo = async (ProductId: string) => {
                return {}
              }
              return await getProductInfo(ProductId!)
            }
          }
        ]
      },
      {
        path:"sellings",
        Component: SellingsLayout,
        loader: async () => {
          const getSellings = async () => []

          let Sellings = await getSellings()

          return Sellings
        },
        children: [
          {
            path: ":SellingId",
            loader: async ({ params }) => {
              let SellingId = params.SellingId;
              const getSellingInfo = async (SellingId: string) => {
                return {}
              }
              return await getSellingInfo(SellingId!)
            }
          }
        ]
      },
      {
        path:"transactions",
        Component: TransactionsLayout,
        loader: async () => {
          const getTransactions = async () => []

          let Transactions = await getTransactions()

          return Transactions
        },
        children: [
          {
            path: ":TransactionId",
            loader: async ({ params }) => {
              let TransactionId = params.TransactionId;
              const getTransactionInfo = async (TransactionId: string) => {
                return {}
              }
              return await getTransactionInfo(TransactionId!)
            }
          }
        ]
      },
      {
        path:"billings",
        Component: BillingsLayout,
        loader: async () => {
          const getBillings = async () => []

          let billings = await getBillings()

          return billings
        },
        children: [
          {
            path: ":billingId",
            loader: async ({ params }) => {
              let billingId = params.billingId;
              const getBillingInfo = async (billingId: string) => {
                return {}
              }
              return await getBillingInfo(billingId!)
            }
          }
        ]
      },
      {
        path:"stores/:storeId",
        loader: async ({ params }) => {
          let storeId = params.storeId;
          const getStoreInfo = async (storeId: string) => {
            let info: Store = {
              id: storeId,
              name: "store",
              tax_doc: "J-12345678-9",
              phone_number: "1234567890",
              address: {
                region: "region",
                city: "city",
                country_code: "VE"
              }
            }
            return info
          }
            
          let storeInfo: Store | null = await getStoreInfo(storeId!)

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
