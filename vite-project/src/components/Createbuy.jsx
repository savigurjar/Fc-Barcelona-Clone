import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addItems, removeItems } from "../Global/slicer";
function Createbuy({ item }) {
    const [inCart, setIncart] = useState(false);
    const count = useSelector((state) => state.slice1.count);
    const dispatch = useDispatch()
    function handleClick() {
        if (inCart) {
            setIncart(false);
            dispatch(removeItems())

        } else {
            setIncart(true);
            dispatch(addItems())

        }
    }
    return (
        <>
            <div className="product-card">
                <img src={item.img} alt={item.name} />
                <p className="product-name">{item.name}</p>
                <p className="product-price">${item.price}</p>
                <button
                    onClick={handleClick}
                    className={inCart ? "remove" : ""}
                >
                    {inCart ? "Remove" : "Add"}
                </button>
            </div>
        </>
    )
}
export default Createbuy;

