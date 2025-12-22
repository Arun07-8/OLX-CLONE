import React, { useState, useEffect } from "react";
import { Modal, ModalBody } from "flowbite-react";
import Input from "../Input/Input";
import { toast, ToastContainer } from "react-toastify";
import { userAuth } from "../Context/auth.jsx";
import { addDoc,collection,serverTimestamp,} from "firebase/firestore";
import { db, fetchFromFirestore, updateProduct } from "../Firebase/Firebase";

import loading from "../../assets/loading.gif";
import fileUpload from "../../assets/fileUpload.svg";
import close from "../../assets/close.svg";

const Sell = ({ status, toggelModalSell, setItems, mode, product }) => {
  const auth = userAuth();

  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");

  const [image, setImage] = useState(null);          
  const [previewImage, setPreviewImage] = useState(""); 
  const [submitting, setSubmitting] = useState(false);


useEffect(() => {
  if (!status) return;

  if (mode === "edit" && product) {
    setTitle(product.title || "");
    setCategory(product.category || "");
    setPrice(product.price || "");
    setDescription(product.description || "");
    setPreviewImage(product.imageUrl || "");
    setImage(null);
  }

  if (mode === "add") {
    resetForm();
  }
}, [status, mode, product]);


  const resetForm = () => {
    setTitle("");
    setCategory("");
    setPrice("");
    setDescription("");
    setImage(null);
    setPreviewImage("");
  };

  const handleImageUpload = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setImage(file);
      setPreviewImage(URL.createObjectURL(file));
    }
  };

  const readImageAsDataUrl = (file) =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(reader.result);
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!auth.user) {
      toast.error("Please login to continue");
      return;
    }

    if (!title || !category || !price || !description) {
      toast.error("All fields are required");
      return;
    }

    setSubmitting(true);

    try {
      if (mode === "add") {

        let imageUrl = "";
        if (image) {
          imageUrl = await readImageAsDataUrl(image);
        }

   const docRef = await addDoc(collection(db, "products"), {
  title: title.trim(),
  category: category.trim(),
  price: price.trim(),
  description: description.trim(),
  imageUrl,
  userId: auth.user.uid,
  userName: auth.user.displayName || "Anonymous",
  createdAt: serverTimestamp(),
});


if (setItems) {
  setItems(prev => [
    {
      id: docRef.id,
      title: title.trim(),
      category: category.trim(),
      price: price.trim(),
      description: description.trim(),
      imageUrl,
      userId: auth.user.uid,
      userName: auth.user.displayName || "Anonymous",
      createdAt: new Date(), // local fallback
    },
    ...(prev || []),
  ]);
}

      } else {

        if (!product?.id) {
          toast.error("No product selected");
          return;
        }

        const updatedData = {
          title: title.trim(),
          category: category.trim(),
          price: price.trim(),
          description: description.trim(),
        };

        if (image) {
          const imageUrl = await readImageAsDataUrl(image);
          updatedData.imageUrl = imageUrl;
        }

        // if image removed
        if (!previewImage && !image) {
          updatedData.imageUrl = "";
        }

await updateProduct(product.id, updatedData);

setItems(prev =>
  prev.map(item =>
    item.id === product.id
      ? { ...item, ...updatedData }
      : item
  )
);

      }

      if (setItems) {
        const data = await fetchFromFirestore();
        setItems(data);
      }

      toast.success(mode === "edit" ? "Product updated" : "Product added");
      toggelModalSell();
      resetForm();
    } catch (err) {
      toast.error("Something went wrong");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <ToastContainer />

      <Modal
        show={status}
        onClose={toggelModalSell}
        size="md"
        popup
        className="bg-black"
      >
        <ModalBody className="p-0 bg-white rounded-lg relative">
          {/* Close */}
          <img
            src={close}
            alt="close"
            onClick={toggelModalSell}
            className="w-6 absolute top-5 right-6 cursor-pointer z-10"
          />

          <div className="flex flex-col px-8 pt-6 pb-6 gap-3">
            <p className="font-bold text-lg">
              {mode === "edit" ? "Edit Product" : "Sell Item"}
            </p>

            <form onSubmit={handleSubmit} className="flex flex-col gap-3">
              <Input id="title" value={title} setInput={setTitle} placeholder="Title" />
              <Input id="category" value={category} setInput={setCategory} placeholder="Category" />
              <Input id="price" value={price} setInput={setPrice} placeholder="Price" />

              <textarea
                className="w-full border-2 border-black rounded-md p-3"
                rows="3"
                placeholder="Description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />

              {/* IMAGE */}
              {previewImage ? (
                <div className="relative h-36 w-full border-2 border-black rounded-md overflow-hidden">
                  <img
                    src={previewImage}
                    alt="preview"
                    className="w-full h-full object-cover"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      setPreviewImage("");
                      setImage(null);
                    }}
                    className="absolute top-2 right-2 bg-black text-white text-xs px-2 py-1 rounded"
                  >
                    Remove
                  </button>
                </div>
              ) : (
                <div className="relative h-36 w-full border-2 border-black rounded-md">
                  <input
                    type="file"
                    onChange={handleImageUpload}
                    className="absolute inset-0 opacity-0 cursor-pointer z-20"
                  />
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <img className="w-10" src={fileUpload} alt="upload" />
                    <p className="text-sm pt-2">Click to upload image</p>
                  </div>
                </div>
              )}

              {submitting ? (
                <div className="flex justify-center pt-2">
                  <img className="w-28" src={loading} alt="loading" />
                </div>
              ) : (
                <button
                  type="submit"
                  className="mt-3 w-full p-3 rounded-lg text-white"
                  style={{ backgroundColor: "#002f34" }}
                >
                  {mode === "edit" ? "Update Item" : "Sell Item"}
                </button>
              )}
            </form>
          </div>
        </ModalBody>
      </Modal>
    </>
  );
};

export default Sell;
