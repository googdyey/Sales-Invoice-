import logo from './logo.svg';
//import './App.css';
import { useState } from 'react';

const products = [
  "Toothpaste",
  "Shampoo",
  "Lotion",
  "Soda",

];

export default function SI() {const [invoiceNo, setinvno] = useState("");
  const [date, setDate] = useState(new Date().toISOString().split("T")[0]);
  const [customer, setCustomer] = useState("");
  const [address, setAddress] = useState("");
  const [notes, setNotes] = useState("");

  const [selectedProduct, setSelectedProduct] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [price, setPrice] = useState(0);
  const [lineItems, setLineItems] = useState([]);

  const handleAdd = () => {
    if (!selectedProduct || quantity <= 0 || price <= 0) return;
    setLineItems([
      ...lineItems,
      {
        id: Date.now(),
        product: selectedProduct,
        quantity: Number(quantity),
        price: Number(price),
        amount: Number(quantity) * Number(price),
      },
    ]);
    setSelectedProduct("");
    setQuantity(1);
    setPrice(0);
  };

  const handleClear = () => {
    setSelectedProduct("");
    setQuantity(1);
    setPrice(0);
  };

  const handleRemove = (id) => setLineItems(lineItems.filter((i) => i.id !== id));

  const totalAmount = lineItems.reduce((sum, i) => sum + i.amount, 0);

  const handleSave = () => {
    alert(`Invoice #${invoiceNo || "—"} saved!\nTotal: ₱${totalAmount.toFixed(2)}`);
  };

  const handleCancel = () => {
    if (("Discard all changes?")) {
      setinvno(""); setDate(""); setCustomer(""); setAddress("");
      setNotes(""); setLineItems([]);
    }
  };

  return (
    <div className='outline'>
      <div className="invoice-wrapper">
        <div className="invoice-card">
          <div className="invoice-header"><br/>
            <span className="invoice-title">{'\u00A0'.repeat (2) } Sales Invoice</span>          
          </div>

          <div className="invoice-body">
            <div className="meta-grid">
              <div className="upper spacer">
                <div className="field-group">
                  <label className='fg-label'>Invoice #</label>
                  <input value={setinvno} onChange={e => setinvno(e.target.value)}  placeholder="001" /> 
                </div>

                <div className="field-group">
                  <label className='fg-label'>Date</label> 
                  <input type="date" value={date} onChange={e => setDate(e.target.value)} />
                </div>
              </div>

              <div className="field-group full spacer">
                <label className='fg-label'>Customer</label>
                <input value={customer} onChange={e => setCustomer(e.target.value)} placeholder="John Cruz" />
              </div>

              <div className="field-group full spacer">
                <label>Address</label>                
                <textarea value={address} onChange={e => setAddress(e.target.value)} placeholder="Manila, PH" rows={2}  />
              </div>
            </div>
            

            <div className="field-group full">
              {/* <label>Product</label>
              <th style={{textAlign:'justify'}}>
              </th> <label> Quantity</label> <label>Price</label>  */}
            </div>
            
            <div className='border pad'>
            <div className="add-row">
              <div className='groups'>
                <div className='group1'>
                  <div className='inner-group1'>
                    <label className=''>Product
                      <select value={selectedProduct} onChange={e => setSelectedProduct(e.target.value)}>
                        <option value="">Select Product</option>
                        {products.map(p => <option key={p} value={p}>{p}</option>)}
                      </select>
                    </label>
                  </div>

                  <div className='inner-group2'>
                    <label className=''> Quantity
                      <input
                        type="number" min="1" value={quantity}
                        onChange={e => setQuantity(e.target.value)}
                        placeholder="Qty"
                        />
                    </label>

                    <label className=''> Price
                      <input
                        type="number" min="0" step="1" value={price}
                        onChange={e => setPrice(e.target.value)}
                        placeholder="Price"
                        />
                    </label>
                  </div>
                
                </div>

                <div className='group2'>
                  <div className="buttons">
                    <button className="btn btn-add" onClick={handleAdd}>Add</button>
                    <button className="btn btn-clear" onClick={handleClear}>Clear</button>
                  </div>
                </div>
              </div>
            </div>

            <div className=''>
              <table className="items-table">
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Quantity</th>
                  <th>Price</th>
                  <th>Amount</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Toothpaste</td>
                  <td>1</td>
                  <td>100</td>
                  <td>100</td>
                </tr>
                <tr>
                  <td>Shampoo</td>
                  <td>1</td>
                  <td>250</td>
                  <td>250</td>
                </tr>
                <tr>
                  <td>Lotion</td>
                  <td>1</td>
                  <td>300</td>
                  <td>300</td>
                </tr>
                <tr>
                  <td>Soda</td>
                  <td>1</td>
                  <td>80</td>
                  <td>80</td>
                </tr>

              </tbody>
            { <tbody>
              {lineItems.length === 0 ? (
                <tr className="empty-row">
                  <td colSpan={5}></td>
                                     
                  </tr>
              ) : lineItems.map(item => (
                <tr key={item.id}>
                  <td>{item.product}</td>
                  <td>{item.quantity}</td>
                  <td>₱{item.price.toFixed(2)}</td>
                  <td>₱{item.amount.toFixed(2)}</td>
                  {/* <td>
                    <button className="remove-btn" onClick={() => handleRemove(item.id)} title="Remove">✕</button>
                  </td> */}
                </tr>
              ))}
            </tbody>}

            </table>
            </div>
            </div>
                  
            <div className="bottom-row">
              <div className=" item1">
                {/* <th style={{textAlign:'right'}}>Total Amount {totalAmount.toFixed(2)}</th> */}

                <label>Notes</label> 
                <textarea value={notes} onChange={e => setNotes(e.target.value)} placeholder="Payment Terms" />
              </div>

              <div className="total-box item2">
                <div className="total-label">Total Amount</div>
                <div className="total-amount">
                  <span className="currency">₱</span>{totalAmount.toFixed(2)}
                </div>
              </div>
              
            </div>

            <div style={{height: "10px"}} />
      
            <div className="footer-actions">
              <button className="btn btn-save" onClick={handleSave}>Save</button>
              <button className="btn btn-cancel" onClick={handleCancel}>Cancel</button>
            </div>
          </div>
        </div>
      </div>
  </div>
)}


