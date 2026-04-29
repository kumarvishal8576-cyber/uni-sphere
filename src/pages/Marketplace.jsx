import React from 'react'
import './Marketplace.css'

const Marketplace = () => {

  //  Dummy Data
  const products = [
    {
      id: 1,
      name: "Engineering Book",
      price: "₹300",
      image: "https://substackcdn.com/image/fetch/$s_!H07p!,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fc16cb4c1-862b-49ab-b3f1-73b9ce6c2c36_3528x2871.jpeg"
    },
    {
      id: 2,
      name: "Calculator",
      price: "₹500",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQHPpMQNKt9Nv9O0xQcTT05095rMXTT_8GKTQ&s"
    },
    {
      id: 3,
      name: "Study Table",
      price: "₹1200",
      image: "https://www.lakkadhaara.com/cdn/shop/files/NimayoSolidWoodStudyTable2.jpg?v=1769405335&width=1445"
    },
    {
    id: 4,
    name: "Laptop Stand Adjustable",
    price: "₹450",
    image: "https://www.portronics.com/cdn/shop/files/1_7aa58f65-2156-4eba-bb9d-4cb6b2ba5961.jpg?v=1711450802"
  },
  {
    id: 5,
    name: "Hostel Mattress",
    price: "₹800",
    image: "https://www.shutterstock.com/image-photo/interior-view-hostel-dormitory-seen-260nw-2715300101.jpg"
  },
  {
    id: 6,
    name: "Desk Lamp LED",
    price: "₹250",
    image: "https://images.woodenstreet.de/image/data/kp-lamps-store/lot-2/study-desk-office-reading-curved-table-lamp-with-adjustable-head-shade/1.jpg"
  },
  {
    id: 7,
    name: "Backpack (College Use)",
    price: "₹700",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRqWLNY8DIFIzIvGNAY79yWmQ_FFO82MBXBRQ&s"
  },
  {
    id: 8,
    name: "Wireless Mouse",
    price: "₹350",
    image: "https://m.media-amazon.com/images/I/61Mk3YqYHpL.jpg"
  },
  {
    id: 9,
    name: "Bluetooth Speaker",
    price: "₹900",
    image: "https://www.boat-lifestyle.com/cdn/shop/files/Stone_SpinXPro_1.png?v=1709717404"
  },
  {
    id: 10,
    name: "Cycle (Used)",
    price: "₹2500",
    image: "https://cdn.pixabay.com/photo/2022/07/29/10/33/bicycle-7351563_1280.jpg"
  },
  {
    id: 11,
    name: "Whiteboard for Study",
    price: "₹600",
    image: "https://t4.ftcdn.net/jpg/01/97/09/39/360_F_197093921_mr1M9zHDsKSEmEGNuQcbGeFDvN60fT3I.jpg"
  },
  {
    id: 12,
    name: "Power Extension Board",
    price: "₹200",
    image: "https://images.meesho.com/images/products/453150124/vjiyf_512.webp?width=512"
  }
  ]

  return (
    <div className="page marketplace">

      {/*  Header */}
      <div className="market-header">
        <h1>Marketplace 🛒</h1>
        <button className="sell-btn">+ Sell Item</button>
      </div>

      {/*  Search */}
      <input 
        type="text" 
        placeholder="Search items..." 
        className="search-bar"
      />

      {/*  Product Grid */}
      <div className="product-grid">
        {products.map((item) => (
          <div className="product-card" key={item.id}>

            <img src={item.image} alt={item.name} />

            <h3>{item.name}</h3>
            <p>{item.price}</p>

            <button className="buy-btn">Buy</button>
            <button className="sell-btn">sell</button>

          </div>
        ))}
      </div>

    </div>
  )
}

export default Marketplace