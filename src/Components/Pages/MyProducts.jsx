import { userAuth } from "../Context/auth.jsx";
import { useEffect ,useState } from "react";
import { useNavigate } from "react-router-dom";
import { itemsContext } from "../Context/items";
import Cards from "../../Components/Cards/Cards";
import Navbar from "../../Components/Navbar/navbar";
import Sell from "../../Components/Modal/Sell";
import { handleDelete} from "../Firebase/Firebase";
import { ToastContainer, toast } from 'react-toastify';


const MyProducts = () => {
  const [editProduct, setEditProduct] = useState(null);
  const auth = userAuth();
  const navigate = useNavigate();
  const {
    items,
    openSell,
    toggleSellModal,
      setItems,    
  } = itemsContext();

  const myProducts = (items || []).filter(
    item => item.userId === auth?.user?.uid
  );

const handleEdit = (product) => {
  setEditProduct(product);   
  toggleSellModal();         
};
const handleDeleteitem = (productId) => {
  toast(
    ({ closeToast }) => (
      <div>
        <p className="font-semibold mb-2">
          Are you sure you want to delete this product?
        </p>

        <div className="flex justify-end gap-2">
          <button
            onClick={() => {
              handleDelete(productId, setItems); // ✅ delete only here
              closeToast();
            }}
            className="bg-red-600 text-white px-3 py-1 rounded"
          >
            OK
          </button>

          <button
            onClick={closeToast}
            className="bg-gray-300 px-3 py-1 rounded"
          >
            Cancel
          </button>
        </div>
      </div>
    ),
    {
      autoClose: false,
      closeOnClick: false,
      closeButton: false,
      type: "warning",
    }
  );


};


// useEffect(() => {
//   if (!auth.user) {
//     navigate("/");
//   }
// }, [auth.user]);

  return (
    <div>
      <Navbar 
        toggleModalSell={toggleSellModal}
      />

      <Cards
        items={myProducts}
        showActions={true}
        onEdit={handleEdit}
        onDelete={handleDeleteitem}
      />

      <Sell
        status={openSell}
        toggelModalSell={toggleSellModal}
        mode="edit"
        product={editProduct}
        setItems={setItems} 
      />
    </div>
  );
};

export default MyProducts;
 