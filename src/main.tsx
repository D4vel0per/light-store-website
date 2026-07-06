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
        Component: ProductsLayout
      },
      {
        path:"sellings",
        Component: SellingsLayout
      },
      {
        path:"transactions",
        Component: TransactionsLayout
      },
      {
        path:"billings",
        Component: BillingsLayout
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
        }
      }
    ]
  }
])

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
