import { Outlet } from 'react-router'
import Header from './Header'

import "./index.css"

function AppLayout() {
  return (<>
    <Header />
    <Outlet />
  </>)
}

export default AppLayout
