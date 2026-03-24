import React from "react";
import { Route, Routes } from "react-router-dom";
import HomePage from "./pages/HomePage";
import {ToastContainer} from "react-toastify"
import Navbar from "./components/Navbar";
import SignupPage from "./pages/SignupPage";
import SigninPage from "./pages/SigninPage";
import ProtectedRoute from "./components/ProtectedRoute";
import CreateAccount from "./components/admin/CreateAccount";
import UserDashboard from "./components/user/UserDashboard";
import AdminDashboard from "./components/admin/AdminDashboard";
import AccountDetails from "./components/user/AccountDetails";
import TransactionHistory from "./components/user/TransactionHistory";
import TransferMoney from "./components/user/TransferMoney";
import GetAllUsers from "./components/admin/GetAllUsers";
import AllTransactions from "./components/admin/AllTransactions";
import ToggleUserStatus from "./components/admin/ToggleUserStatus";
import UserAccountStatus from "./components/admin/UserAccountStatus";
import AllAccounts from "./components/admin/AllAccounts";
// import UserTransactionsStatus from "./components/admin/UserTransactionStatus";
// import TransactionStaus from "./components/user/TransactionStatus";
import AboutPage from "./pages/AboutPage";
import HelpPage from "./pages/HelpPage";
import LinkAccounts from "./components/user/LinkAccounts";
import LinkedAccShow from "./components/user/LinkAccShow";

const App = () => {
  return (
    <div>
      <ToastContainer />
      <Navbar/>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/signin" element={<SigninPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/help" element={<HelpPage />} />
        
        <Route path="/user" element={
          <ProtectedRoute role="user">
            <UserDashboard/>
          </ProtectedRoute>
        } />
        <Route path="/users/all-account" element={<AccountDetails />} />
        <Route path="/transactions-history" element={<TransactionHistory />} />
        <Route path="/user/link-account" element={<LinkAccounts />} />
        <Route path="/user/show/link-accounts" element={<LinkedAccShow />} />
        <Route path="/transfer" element={<TransferMoney />} />
        {/* <Route path="/transaction/status" element={<TransactionStatus/>}/> */}

        <Route path="/admin" element={ 
          <ProtectedRoute role="admin">
            <AdminDashboard/>
          </ProtectedRoute>
        } />
        <Route path="/create-account" element={<CreateAccount/>}/>
        <Route path="/admin/all-user" element={<GetAllUsers />} />
        <Route path="/admin/transactions-history" element={<AllTransactions />} />
        <Route path="/admin/change/user-status" element={<ToggleUserStatus />} />
        <Route path="/admin/change/account-status" element={<UserAccountStatus />} />
        <Route path="/admin/all-account" element={<AllAccounts />} />
        {/* <Route path="/admin/transactions-status" element={<UserTransactionsStatus/>}/> */}
        </Routes>
    </div>
  );
};

export default App;
