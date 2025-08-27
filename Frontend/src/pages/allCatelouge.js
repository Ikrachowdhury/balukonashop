import Navbar from '../assets/Navbar';
import CardDesign from '../components/cardDesign';
import { likeData } from "data/youMayLikeData";
import FilterData from 'components/filterBy';
import FooterSection from 'assets/Footer';
import { useState } from 'react';
import { useParams } from 'react-router-dom';

const AllCategory = () => {
  const { catalogueName } = useParams();
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const handleFilterChange = ({ products, loading, error }) => {
    setFilteredProducts(products);
    setLoading(loading);
    setError(error);
  };
  
  return (
    <div classNameName='mb-8'>
      <Navbar />
      <div className="container mx-auto flex items-center justify-between my-5">
        <FilterData onFilterChange={handleFilterChange} defaultCatalogueName={catalogueName} />
        {/* <SortBy /> */}
      </div>
      <CardDesign likeData={filteredProducts} loading={loading} error={error} />
      <FooterSection />
    </div>
  )
}

export default AllCategory;