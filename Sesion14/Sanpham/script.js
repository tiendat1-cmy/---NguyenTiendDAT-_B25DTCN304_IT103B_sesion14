const products = [
    { id: 1, name: "Bánh Chưng", price: 150000, img: "/img/banhchung.webp" },
    { id: 2, name: "Giò Lụa", price: 180000, img: "/img/giolua.jpg" },
    { id: 3, name: "Cành Đào", price: 500000, img: "/img/canhdao.webp" },
    { id: 4, name: "Mứt Tết", price: 120000, img: "/img/muttet.webp" },
    { id: 5, name: "Lì Xì (Tệp)", price: 20000, img: "/img/lixi.webp" },
    { id: 6, name: "Dưa Hấu", price: 60000, img: "/img/duahau.jpg " }
];
// xác định các dữ liệu quan trong
const carts = [
    {
        id : 1,
        products
    }
];

// trích xuất phần tử html
const productlistelement = document.querySelector('#product-list')
const formatcurren = (price) => {
        return price.toLocaleString('vi', {style : 'currency', currency : 'VND'});

};
// render danh sách sản phẩm tết 

const renderproduct = (products) => {
    if(Array.isArray(products)) {
        let productcardhtml ="";
        products.forEach((product) => {
            productcardhtml += `
             <div class="product-card">
                    <img src=${product.img} alt="">
                    <h3>${product.name}</h3>
                    <p class="price">${product.price}</p>
                    <button class="btn-add" id="btn-add-${product.id}">Thêm vào giỏ</button>
                </div>`

        });
        console.log("productcard html",productcardhtml);
        // gắn chuỗi html chứ thông tin sản phẩm vào thẻ danh sách
        productlistelement.innerHTML = productcardhtml;
    }
};

const renderCarts = (carts) => {
    if(Array.isArray(carts)){
       const elementMaps = carts.map((element) => {
        return `
         <ul id="cart-list">
                    <li class="empty-msg">Chưa có món nào...</li>
                    <li>
                        <span class="cart-item-name">Bánh Chưng Tranh Khúc</span>
                        <div>
                            <span class="cart-item-price">150.000</span>
                            <button class="btn-remove">X</button>
                        </div>
                    </li>
        `;
        });
        // chuyển đổi mảng thành chuỗi 
        const elementConverted = elementMaps.join("");
        
        // Dán chuỗi HTML chứa sẵn sản phẩm vào danh bạ 
        cartListElemment.innerHTML = elementConverted;
    }
};

renderproduct(products);