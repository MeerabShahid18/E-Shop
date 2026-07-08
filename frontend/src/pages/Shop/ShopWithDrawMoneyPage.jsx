import React from 'react'
import DashboardHeader from '../../components/Shop/DashboardHeader'
import WithdrawMoney from "../../components/Shop/WithdrawMoney.jsx";
import DashboardSideBar from '../../components/Shop/layout/DashboardSideBar';

const ShopWithDrawMoneyPage = () => {
  return (
    <div>
    <DashboardHeader />
    <div className="flex items-start justify-between w-full">
      <div className="w-[80px] md:w-[330px]">
        <DashboardSideBar active={7} />
      </div>
       <WithdrawMoney />
    </div>
  </div>
  )
}

export default ShopWithDrawMoneyPage