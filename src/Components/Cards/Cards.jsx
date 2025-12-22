import React from "react";
import { Link } from "react-router-dom";
import Favorite from "../../assets/favorite.svg";

const Cards = ({ items, showActions, onEdit, onDelete }) => {
  return (
    <div className="p-10 px-5 sm:px-15 md:px-30 lg:px-40 min-h-screen bg-gray-50">
      
      {!showActions ? (
        <h1
          style={{ color: "#002f34" }}
          className="text-2xl font-bold mb-6 tracking-tight"
        >
          Fresh recommendations
        </h1>
      ) : (
        <h1
          style={{ color: "#002f34" }}
          className="text-2xl font-bold mb-6 tracking-tight"
        >
          My Products
        </h1>
      )}


      <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 pt-5">
        {items?.map((item) => {
          const CardContent = (
            <div
              className={`relative w-full rounded-md bg-white overflow-hidden cursor-pointer
                border border-gray-200 shadow-sm hover:shadow-md hover:border-gray-900
                transition-all duration-200 ${
                  showActions ? "h-80" : "h-72"
                }`}
            >
    
              <div className="w-full h-44 bg-white flex items-center justify-center p-2 overflow-hidden">
                <img
                  className="h-full w-full object-cover"
                  src={item.imageUrl || "https://via.placeholder.com/150"}
                  alt={item.title}
                />
              </div>

      
              <div className={`p-3 space-y-1 ${showActions ? "pb-14" : ""}`}>
                <h1
                  style={{ color: "#002f34" }}
                  className="font-bold text-xl"
                >
                  ₹{item.price}
                </h1>

                <p className="text-xs text-gray-700 uppercase tracking-wide">
                  {item.category}
                </p>

                <p className="text-sm text-gray-900 line-clamp-2 min-h-[40px]">
                  {item.title}
                </p>
              </div>

              {!showActions && (
                <div className="absolute p-2 bg-white rounded-full top-3 right-3 shadow-md">
                  <img className="w-5" src={Favorite} alt="favorite" />
                </div>
              )}

         
              {showActions && (
                <div className="absolute bottom-3 left-3 right-3 flex gap-2">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onEdit(item); 
                    }}
                    className="flex-1 bg-blue-600 text-white text-sm py-2 rounded hover:bg-blue-700 transition-colors"
                  >
                    Edit
                  </button>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onDelete(item.id); 
                    }}
                    className="flex-1 bg-red-600 text-white text-sm py-2 rounded hover:bg-red-700 transition-colors"
                  >
                    Delete
                  </button>
                </div>
              )}
            </div>
          );

          return showActions ? (
            <div key={item.id}>{CardContent}</div>
          ) : (
            <Link to="/details" state={{ item }} key={item.id}>
              {CardContent}
            </Link>
          );
        })}
      </div>
    </div>
  );
};

export default Cards;
