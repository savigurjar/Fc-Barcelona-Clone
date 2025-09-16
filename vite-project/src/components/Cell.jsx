import Createbuy from "./Createbuy"
import "../css/Cell.css"

const arr = [
    { id: 1, price: "19.56", img: "https://store.fcbarcelona.com/cdn/shop/files/HJ4590-456_415227879_D_A_1X1ucl.jpg?v=1751431616&width=823", name: "UCL men Home Jersey" },
    { id: 2, price: "12.30", img: "https://store.fcbarcelona.com/cdn/shop/files/pedri-ucl_fe2c2d3d-ef36-45c8-93d8-80a01e00910a.webp?v=1752566115&width=823", name: "Pedri|UCL" },
    { id: 3, price: "10.7", img: "https://store.fcbarcelona.com/cdn/shop/files/HJ5637-456_415094673_D_A_1X1_b3cee2e6-8bc8-4779-9af0-0f078bb73d18.jpg?v=1751430268&width=823", name: "Baby Home Kit" },

    { id: 4, price: "19.56", img: "https://store.fcbarcelona.com/cdn/shop/files/HJ4590-456_415227879_D_A_1X1ucl.jpg?v=1751431616&width=823", name: "UCL men Home Jersey" },
    { id: 5, price: "12.30", img: "https://store.fcbarcelona.com/cdn/shop/files/pedri-ucl_fe2c2d3d-ef36-45c8-93d8-80a01e00910a.webp?v=1752566115&width=823", name: "Pedri|UCL" },
    { id: 6, price: "10.7", img: "https://store.fcbarcelona.com/cdn/shop/files/HJ5637-456_415094673_D_A_1X1_b3cee2e6-8bc8-4779-9af0-0f078bb73d18.jpg?v=1751430268&width=823", name: "Baby Home Kit" },

    { id: 7, price: "19.56", img: "https://store.fcbarcelona.com/cdn/shop/files/HJ4590-456_415227879_D_A_1X1ucl.jpg?v=1751431616&width=823", name: "UCL men Home Jersey" },
    { id: 8, price: "12.30", img: "https://store.fcbarcelona.com/cdn/shop/files/pedri-ucl_fe2c2d3d-ef36-45c8-93d8-80a01e00910a.webp?v=1752566115&width=823", name: "Pedri|UCL" },
    { id: 9, price: "10.7", img: "https://store.fcbarcelona.com/cdn/shop/files/HJ5637-456_415094673_D_A_1X1_b3cee2e6-8bc8-4779-9af0-0f078bb73d18.jpg?v=1751430268&width=823", name: "Baby Home Kit" }
]


function Cell() {
    return (
        <>
            <div className="celling">
                {arr.map((item) => (
                    <Createbuy key={item.id} item={item} />
                ))}
            </div>
        </>
    )
}
export default Cell;