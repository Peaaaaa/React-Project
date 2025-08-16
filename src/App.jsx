import ProductCard from "./components/ProductCard";


function App() {
  const ProductData = [
    {
      image: "1.jpg",
      name: "Fiery Skoop",
      price: "$20.99",
      description: "It's got bold prints and signature embroidered patches to show off your fierce style.",
     
    },
    {
      image: "2.jpg",
      name: "Nero Evergreen",
      price: "$39.99",
      description: "Show the world your impeccable and personal style. This sweater is not just clothing; but it is YOU",
    
    },
    {
      image: "3.jpg",
      name: "Shiroi Sweater",
      price: "$34.99",  
      description: "Another day, another sweater for the sweater-iffic season. Wear it, wear you, with pride and style.",
   
    },
    {
      image: "4.jpg",
      name: "Bulan T-shirt",
      price: "$20.99",
      description: "This is SB19 Ken Felip Bulan Grunge T-shirt. A must have for all the fans of Felip Ken.",

    },
    {
      image: "5.jpg",
      name: "Felip 7sins Shirt ",
      price: "$16.99",
      description: "Premium cotton shirt with 7sins poster print from SB19 Felip's album 7sins.",

    },
    {
      image: "6.jpg",
      name: "7sins Hoodie",
      price: "$45.99",
      description: "Cotton/fleece black hoodie with angel and demon silver print at the back and embroidered 7sins logo on the hood.",
    },
  ]
    return (
       <div className='center-ui'>
      {ProductData.map((product, index) => (
        <ProductCard key={index} data={product} />
      ))}
    </div>
  )
}

export default App;