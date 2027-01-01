import Header from "./Header";
import ServicesPricesCard from "./ServicesPrices";
import ServicesCard from "./ServicesCard";

function ServicesPrices() {
  return (
    <body className="h-screen justify-center items-baseline  gap-10 sm:grid-cols-3 overflow-x-hidden">
      <div>
        <Header></Header>
        <ServicesCard></ServicesCard>
      </div>
    </body>
  );
}

export default ServicesPrices;
