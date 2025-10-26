import { useContext, useState, useMemo } from "react";
import { themeContext } from "./ThemeContext";

export default function Rooms() {
  const { theme } = useContext(themeContext);
  const [sorted, setSorted] = useState(false);

  const availableRooms = [
    {
      roomNo: 101,
      about: "A cozy single room perfect for solo travelers.",
      price: "₹1500/night",
      numericPrice: 1500,
      capacity: "1 person",
      type: "Single Deluxe",
      rating: "⭐️⭐️⭐️⭐️",
      image:
        "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=800&q=80"
    },
    {
      roomNo: 202,
      about: "Spacious double room with beautiful mountain view.",
      price: "₹2500/night",
      numericPrice: 2500,
      capacity: "2 persons",
      type: "Double Premium",
      rating: "⭐️⭐️⭐️⭐️⭐️",
      image:
        "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80"
    },
    {
      roomNo: 303,
      about: "Luxury suite with a balcony and modern interiors.",
      price: "₹4000/night",
      numericPrice: 4000,
      capacity: "3 persons",
      type: "Executive Suite",
      rating: "⭐️⭐️⭐️⭐️⭐️",
      image:
        "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=800&q=80"
    },
    {
      roomNo: 304,
      about: "A cozy single room perfect for solo travelers.",
      price: "₹1000/night",
      numericPrice: 1000,
      capacity: "1 person",
      type: "Single Deluxe",
      rating: "⭐️⭐️⭐️⭐️",
      image:
        "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=800&q=80"
    },
    {
      roomNo: 305,
      about: "A cozy single room perfect for solo travelers.",
      price: "₹15000/night",
      numericPrice: 15000,
      capacity: "1 person",
      type: "Single Deluxe",
      rating: "⭐️⭐️⭐️⭐️",
      image:
        "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=800&q=80"
    },
    {
      roomNo: 404,
      about: "Comfortable family room with two double beds.",
      price: "₹5500/night",
      numericPrice: 5500,
      capacity: "4 persons",
      type: "Family Room",
      rating: "⭐️⭐️⭐️⭐️",
      image:
        "https://images.unsplash.com/photo-1600585154205-0c4b3f4d6936?auto=format&fit=crop&w=800&q=80"
    }
  ];
   
  const sortedRooms = useMemo(()=>{
    if(sorted){
        return(
            [...availableRooms].sort((a,b)=> a.numericPrice - b.numericPrice)
        )
    }
    return(availableRooms)
  },[sorted]);
  return (
    <div className={`room-page ${theme ? "light" : "dark"}`}>
      <h2>Available Rooms</h2>
      <button onClick={()=>{setSorted(!sorted)}}>{sorted?"Sort by room number":"Sort by price"}</button>
      <div className="room-list">
        {sortedRooms.map((item) => (
          <div key={item.roomNo} className="room-card">
            <img src={item.image} alt={`Room ${item.roomNo}`} />
            <div className="room-info">
              <h3>Room No: {item.roomNo}</h3>
              <p>{item.about}</p>
              <p><strong>Type:</strong> {item.type}</p>
              <p><strong>Capacity:</strong> {item.capacity}</p>
              <p><strong>Price:</strong> {item.price}</p>
              <p><strong>Rating:</strong> {item.rating}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
