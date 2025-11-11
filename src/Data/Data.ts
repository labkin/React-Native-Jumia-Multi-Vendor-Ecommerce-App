import { FilterOption } from "../Components/Card/StickyFilterHeader";
import { CategoryItem, sliderParams } from "../Types/TypesParams";

export interface BannerItem {
  _id: string;
  title: string;
  price: string;
  subtitle: string;
  backgroundColor: string;
  imageUrl: string;
}

export const bannerData: BannerItem[] = [
  {
    _id: '1',
    title: 'Shoes For\nAll Occasions',
    price: '₦9,999',
    subtitle: 'and below',
    backgroundColor: '#2C5F6F',
    imageUrl:"http://172.20.10.4:8082/assets/Banner/AwoofBanner.png"
    // image: 'https://via.placeholder.com/150x100/FFB366/FFFFFF?text=Shoes',
  },
  { 
    _id: '2',
    title: 'Electronics\nBig Sale',
    price: '₦15,999',
    subtitle: 'starting from',
    backgroundColor: '#D4793C',
    imageUrl:"http://172.20.10.4:8082/assets/Banner/Banner2.jpg"
    // image: 'https://via.placeholder.com/150x100/4A90A4/FFFFFF?text=Electronics',
  },
  {
    _id: '3',
    title: 'Fashion\nTrends 2024',
    price: '₦7,500',
    subtitle: 'up to 70% off',
    backgroundColor: '#6B4E71',
    imageUrl:"http://172.20.10.4:8082/assets/Banner/KidsConner.jpg"
   
    // image: 'https://via.placeholder.com/150x100/8B9DC3/FFFFFF?text=Fashion',
  },

  /*{
    _id: '4',
    title: 'Fashion\nTrends 2024',
    price: '₦7,500',
    subtitle: 'up to 70% off',
    backgroundColor: '#6B4E71',
    imageUrl:"http://172.20.10.4:8081/assets/assets/Banner/bannerSlider3.jpg"
   
    // image: 'https://via.placeholder.com/150x100/8B9DC3/FFFFFF?text=Fashion',
  },
  {
    _id: '5',
    title: 'Fashion\nTrends 2024',
    price: '₦7,500',
    subtitle: 'up to 70% off',
    backgroundColor: '#6B4E71',
    imageUrl:"http://172.20.10.4:8081/assets/assets/Banner/DeliverySlider.jpg"
   
    // image: 'https://via.placeholder.com/150x100/8B9DC3/FFFFFF?text=Fashion',
  },*/
];

export const filterTab: FilterOption[] = [
    { id: 'express', label: 'EXPRESS', icon: '🚀' },
    // { id: 'shipped', label: 'Shipped from Nigeria' },
    { id: 'brand', label: 'Brand', icon: '▼' },
    { id: 'price', label: 'Price', icon: '▼' },
]  
