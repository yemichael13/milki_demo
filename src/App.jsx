import { useState } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import './App.css'
import Login from './pages/login'

//sales pages
import Transaction from './pages/sales/Transaction'
import Customers from './pages/sales/Customers'
import Credit from './pages/sales/Credit'
import Create_Txn from './pages/sales/Create_Txn'

//procurement pages
import Supplier from './pages/procurement/Supplier'
import Debt from './pages/procurement/Debt'
import Create_Txn_Proc from './pages/procurement/Create_Txn'
import Transaction_Proc from './pages/procurement/Transaction'

//production pages
import Transaction_Prod from './pages/production/Transaction'

//accountant pages
import Transaction_Acc from './pages/accountant/Transaction'
import Review_Acc from './pages/accountant/Review_Txn'
import Credit_Debt from './pages/accountant/Credit_Debt'

//manager pages
import Transaction_Mgr from './pages/manager/Transaction'
import Credit_Debt_Mgr from './pages/manager/Credit_Debt'
import Review_Man from './pages/manager/Review_Txn'
import Report from './pages/manager/Report'

//admin pages
import Manage_Users from './pages/admin/Manage_Users'

function App() {
  return (
    <div>
      <Router>
        <Routes>
          <Route path="/" element={<Login />} />

          <Route path='/sales_txn' element={<Transaction />} />
          <Route path='/customers' element={<Customers />} />
          <Route path='/customer-credit' element={<Credit />} />
          <Route path='/create-transaction' element={<Create_Txn />} />

          <Route path='/procurement_txn' element={<Transaction_Proc />} />
          <Route path='/suppliers' element={<Supplier />} />
          <Route path='/debt' element={<Debt />} />
          <Route path='/create-proc-txn' element={<Create_Txn_Proc />} />

          <Route path='/production_txn' element={<Transaction_Prod />} />

          <Route path='/accountant_txn' element={<Transaction_Acc />} />
          <Route path='/review-acc' element={<Review_Acc />} />
          <Route path='/credit-debt' element={<Credit_Debt />} />

          <Route path='/manager_txn' element={<Transaction_Mgr />} />
          <Route path='/review-mgr' element={<Review_Man />} />
          <Route path='/credit-debt-mgr' element={<Credit_Debt_Mgr />} />
          <Route path='/report' element={<Report />} />

          <Route path='/manage-users' element={<Manage_Users />} />
        </Routes>
      </Router>
    </div>
  )
}

export default App
