import { useState } from "react";

function App() {
  const [showmodal, setShowmodal] = useState(false);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [img, setImg] = useState("");
  const [catId, setCatId] = useState(1);
  const [editId, setEditId] = useState(null);

  const drinks = [
    {
      id: 1,
      name: "Redbull",
      price: 39000,
      categoryId: 1,
      img: "https://kyctradingcompanyltd.com.tr/wp-content/uploads/2024/05/red-bull-energy-drink-250ml.jpg",
    },
    {
      id: 2,
      name: "Gorilla",
      price: 12000,
      categoryId: 1,
      img: "https://optom.app/8442-thickbox_default/gorilla-energy-drink-450ml.jpg",
    },
    {
      id: 3,
      name: "Monster",
      price: 22000,
      categoryId: 2,
      img: "https://images.uzum.uz/ct02fhlpq3ggq63emc6g/original.jpg",
    },
    {
      id: 4,
      name: "Flesh",
      price: 12000,
      categoryId: 3,
      img: "https://www.okmarket.ru/upload/iblock/a83/4l136zp0l6ajpej401n739e6ewqnzc9v/860404.jpg",
    },
    {
      id: 5,
      name: "Royal",
      price: 8000,
      categoryId: 4,
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSddq7dOBGG6R3w6Sb3LCn9QtbwYXw1MWxJaQ&s",
    },
  ];
  const [energyDrink, setEnergyDrink] = useState(drinks);
  const category = [
    { id: 1, name: "Energy" },
    { id: 2, name: "Milk" },
    { id: 3, name: "Juice" },
    { id: 4, name: "Tea" },
  ];

  // Uni Change

  // function filterDrink(evt, type){
  //   if(type == "search"){
  //     const filteredDrinks = energyDrink.filter(item => item.name.toLowerCase().includes(evt.target.value.toLowerCase()))
  //     setenergyDrink(filteredDrinks);
  //   }
  //   else{
  //     if(evt.target.value == 0){
  //     setenergyDrink(drinks)
  //   }
  //     else{
  //       const findedDrinks = drinks.filter(item => item.categoryId == evt.target.value)
  //       setenergyDrink(findedDrinks);
  //     }
  //   }
  // }

  // Search part
  function handleSearch(evt) {
    const filteredDrinks = drinks.filter((item) =>
      item.name.toLowerCase().includes(evt.target.value.toLowerCase()),
    );
    setEnergyDrink(filteredDrinks);
  }
  //  Select Change
  function handleChooseCategory(evt) {
    if (evt.target.value == 0) {
      setEnergyDrink(drinks);
    } else {
      const findedDrinks = drinks.filter(
        (item) => item.categoryId === Number(evt.target.value),
      );
      setEnergyDrink(findedDrinks);
    }
  }

  // Create Button
  // function handleCreateBtnClick(){
  //   setShowmodal(true)
  // }

  // Create Drink
  function handleSubmit(evt) {
    evt.preventDefault();

    if (editId) {
      // UPDATE
      const updated = energyDrink.map((item) =>
        item.id === editId
          ? {
              ...item,
              name,
              price: Number(price),
              img,
              categoryId: catId,
            }
          : item,
      );

      setEnergyDrink(updated);
    } else {
      // CREATE
      const newDrink = {
        id: Date.now(),
        name,
        price: Number(price),
        img,
        categoryId: catId,
      };

      setEnergyDrink([...energyDrink, newDrink]);
    }

    // reset
    setName("");
    setPrice("");
    setImg("");
    setCatId(1);
    setEditId(null);
    setShowmodal(false);
  }

  // Delete
  function handleDelete(ind) {
    energyDrink.splice(ind, 1);
    setEnergyDrink([...energyDrink]);
  }

  // Edit
  function handleEdit(id) {
    const item = energyDrink.find((d) => d.id === id);

    setName(item.name);
    setPrice(item.price);
    setImg(item.img);
    setCatId(item.categoryId);

    setEditId(id); 
    setShowmodal(true); 
  }

  return (
    <div className="p-5">
      <div className="flex items-center gap-7.5">
        <input
          onChange={handleSearch}
          className="border border-black rounded-md w-50"
          type="text"
          placeholder="Search name"
        />
        <select
          onChange={handleChooseCategory}
          className="border border-black rounded-md w-50"
        >
          {[{ id: 0, name: "All" }, ...category].map((item) => (
            <option key={item.id} value={item.id}>
              {item.name}
            </option>
          ))}
        </select>
        <button
          onClick={() => {
            setName("");
            setPrice("");
            setImg("");
            setCatId(1);
            setEditId(null);
            setShowmodal(true);
          }}
          className="bg-blue-700 text-white font-bold p-2 rounded-md"
        >
          Create
        </button>
      </div>
      <ul className="flex justify-center flex-wrap gap-10 mt-10">
        {energyDrink.map((item, index) => (
          <li onDoubleClick={() => handleDelete(index)}
            key={item.id}
            className="w-75 bg-slate-200 rounded-md p-2"
          >
            <img
              className="h-50 object-contain"
              src={item.img}
              alt={item.name}
              width={300}
            />
            <h2>
              {item.name} - {item.price}
            </h2>
            <button onClick={() => handleEdit(item.id)}>Edit</button>
          </li>
        ))}
      </ul>
      <div onClick={(evt) => evt.target.id === "wrapper" && setShowmodal(false)}
        id="wrapper"
        className={`fixed ${showmodal ? "" : "scale-0"} duration-300 top-0 bottom-0 left-0 right-0 bg-[#00000099] backdrop:blur`}
      >
        <div className="absolute flex justify-center items-center top-0 bottom-0 left-0 right-0 m-auto w-110 h-60 p-2 rounded-2xl bg-white">
          <form onSubmit={handleSubmit} className="flex flex-wrap gap-3 w-full">
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              type="text"
              placeholder="Drink name"
              className="border p-2 rounded"
              required
            />

            <input
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              type="number"
              placeholder="Price"
              className="border p-2 rounded"
              required
            />

            <input
              value={img}
              onChange={(e) => setImg(e.target.value)}
              type="text"
              placeholder="Image URL"
              className="border p-2 rounded"
            />

            <select
              value={catId}
              onChange={(e) => setCatId(Number(e.target.value))}
              className="border p-2 rounded"
            >
              {category.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.name}
                </option>
              ))}
            </select>

            <button
              type="submit"
              className="bg-green-700 text-white p-2 rounded"
            >
              Create
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default App;
