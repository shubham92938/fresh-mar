import './Dashboard.css'
import { useState } from "react";
import WelcomeHeader from "../../Components/Dashboard/welcomeheader/welcomeHeader";
import StatsCards from "../../Components/Dashboard/StatCard/StatsCards";
import ExpireCard from "../../Components/Dashboard/Expiring Soon/ExpireCard";
import AlertsSummary from "../../Components/Dashboard/AlertsSummary/AlertsSummary";
import TopCategories from '../../Components/Dashboard/TopCategories/TopCategories';
import RecentProducts from '../../Components/Dashboard/RecentProducts/RecentProducts';
import ExpiryOverview from '../../Components/Dashboard/Expiryoverview/ExpiryOverview';

const Dashboard = () => {

   

    return (
        <div className="dashboard">
                <div className="main-content">

                    <WelcomeHeader />

                    <StatsCards />

                    <div className="cards-row">
                        <ExpireCard />
                        <AlertsSummary />
                         <TopCategories />
                    </div>

                    <div className="cards-row">
                        <RecentProducts />
                        <ExpiryOverview />
                    </div>

                </div>

            </div>

    )
}

export default Dashboard