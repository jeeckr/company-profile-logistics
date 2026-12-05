import { FunctionComponent } from "react"
import { Box } from '@mui/material';
import HomeHero from "@/modules/home/HomeHero";
import CustomerService from "@/modules/home/CustomerService";
import CustomerTestimony from "@/modules/home/CustomerTestimony";
import Promotion from "@/modules/home/Promotion";
import TrackingPackage from "@/modules/home/TrackingPackage";
import ShippingSchedule from "@/modules/home/ShippingSchedule";
import ShippingMethod from "@/modules/home/ShippingMethod";

const HomePage: FunctionComponent = () => {
  return (
    <Box>
      <HomeHero />
      <CustomerService />
      <ShippingMethod />
      <TrackingPackage />
      <ShippingSchedule />
      <CustomerTestimony />
      <Promotion />
    </Box>
  )
}

export default HomePage
