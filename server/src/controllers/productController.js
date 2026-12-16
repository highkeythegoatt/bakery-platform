const cakes = [
  {
    id: 1,
    name: "Chocolate Truffle",
    price: 650,
    weight: "1 kg",
    category: "Chocolate"
  },
  {
    id: 2,
    name: "Black Forest",
    price: 550,
    weight: "1 kg",
    category: "Classic"
  },
  {
    id: 3,
    name: "Red Velvet",
    price: 750,
    weight: "1 kg",
    category: "Premium"
  },
  {
    id: 4,
    name: "Vanilla Sponge",
    price: 400,
    weight: "500 g",
    category: "Classic"
  },
  {
    id: 5,
    name: "Butterscotch",
    price: 600,
    weight: "1 kg",
    category: "Special"
  }
];


const getAllProducts=(req,res)=>{


    res.status(200).json(cakes)
}


export default getAllProducts;