import React from 'react';

const products = [
  { id: 1, name: "Laptop ASUS", inputPrice: 15000, outPrice: 18500, stock: 5 },
  { id: 2, name: "Chuột", inputPrice: 300, outPrice: 450, stock: 0 },
  { id: 3, name: "Bàn phím", inputPrice: 800, outPrice: 1200, stock: 10 },
  { id: 4, name: "Màn hình Dell", inputPrice: 3500, outPrice: 4200, stock: 2 }
];

export default function App() {
  // 1. state còn hàng/hết hàng
  const productsWithStatus = products.map(product => ({
    ...product,
    status: product.stock > 0 ? "Còn hàng" : "Hết hàng"
  }));

  // 2. Find max min price product
  const maxPriceProduct = products.reduce((max, p) => p.outPrice > max.outPrice ? p : products[0]);
  const minPriceProduct = products.reduce((min, p) => p.outPrice < min.outPrice ? p : products[0]);

  // 3. Sort products by profit 
  const sortedByProfit = [...products].sort((a, b) => {
    const profitA = a.outPrice - a.inputPrice;
    const profitB = b.outPrice - b.inputPrice;
    return profitB - profitA;
  });

  return (
    <div style={{ padding: "20px", fontFamily: "Arial", color: "#000" }}>
      <h2>Quản lý Sản phẩm</h2>

      {/* P1 */}
      <h3>1. Danh sách sản phẩm và trạng thái</h3>
      <ul>
        {productsWithStatus.map(p => (
          <li key={p.id}>
            <b>{p.name}</b> - Giá bán: {p.outPrice} - Tồn kho: {p.stock} 
            <span style={{ marginLeft: "10px" }}>
              [{p.status}]
            </span>
          </li>
        ))}
      </ul>

      {/* P2 */}
      <h3>2. Sản phẩm giá cao nhất và thấp nhất</h3>
      <p>Giá cao nhất: <b>{maxPriceProduct.name}</b> ({maxPriceProduct.outPrice})</p>
      <p>Giá thấp nhất: <b>{minPriceProduct.name}</b> ({minPriceProduct.outPrice})</p>

      {/* P3 */}
      <h3>3. Sắp xếp theo lợi nhuận giảm dần</h3>
      <table border="1" cellPadding="8" style={{ borderCollapse: "collapse" }}>
        <thead>
          <tr>
            <th>STT</th>
            <th>Tên sản phẩm</th>
            <th>Giá nhập</th>
            <th>Giá bán</th>
            <th>Lợi nhuận</th>
          </tr>
        </thead>
        <tbody>
          {sortedByProfit.map((p, index) => {
            const profit = p.outPrice - p.inputPrice;
            return (
              <tr key={p.id}>
                <td>{index + 1}</td>
                <td>{p.name}</td>
                <td>{p.inputPrice}</td>
                <td>{p.outPrice}</td>
                <td>{profit}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}