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

interface ProductInfo {
  name: string
  description: string
}

interface StoreInfo {
  name: string
  location: string,
  description: string
  id: string
  imageBase64: string
  created_at: string
  updated_at: string
  products: ProductInfo[]
}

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
            return {
              name: "name",
              location: "string",
              description: "string",
              id: storeId,
              imageBase64: "string",
              created_at: "string",
              updated_at: "string",
              products: [
                {
                  name: "string",
                  description: "string"
                }
              ]
            }
          }
            
          let storeInfo: StoreInfo | null = await getStoreInfo(storeId!)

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
