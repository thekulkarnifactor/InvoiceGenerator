// src/components/DocumentForm.js
import React from 'react';

const DocumentForm = ({ formData, onChange }) => {
  const updateField = (section, field, value) => {
    const newData = { ...formData };
    if (section) {
      newData[section] = { ...newData[section], [field]: value };
    } else {
      newData[field] = value;
    }
    onChange(newData);
  };

  const updateItem = (index, field, value) => {
    const newItems = [...formData.items];
    newItems[index] = { ...newItems[index], [field]: value };
    
    // Auto-calculate amount
    if (field === 'quantity' || field === 'rate') {
      const qty = parseFloat(field === 'quantity' ? value : newItems[index].quantity) || 0;
      const rate = parseFloat(field === 'rate' ? value : newItems[index].rate) || 0;
      newItems[index].amount = qty * rate;
    }
    
    onChange({ ...formData, items: newItems });
  };

  const addItem = () => {
    const newItems = [...formData.items, {
      srNo: formData.items.length + 1,
      description: '',
      quantity: 0,
      rate: 0,
      amount: 0,
      hsn: ''
    }];
    onChange({ ...formData, items: newItems });
  };

  const removeItem = (index) => {
    const newItems = formData.items.filter((_, i) => i !== index);
    // Re-number items
    const renumberedItems = newItems.map((item, idx) => ({
      ...item,
      srNo: idx + 1
    }));
    onChange({ ...formData, items: renumberedItems });
  };

  const calculateTotals = () => {
    const subtotal = formData.items.reduce((sum, item) => sum + (parseFloat(item.amount) || 0), 0);
    const cgst = subtotal * 0.09;
    const sgst = subtotal * 0.09;
    const total = subtotal + cgst + sgst;
    return { subtotal, cgst, sgst, total };
  };

  const totals = calculateTotals();

  return (
    <div className="document-form">
      {/* Document Type Selection */}
      <div className="form-section">
        <h3>📋 Document Type</h3>
        <select 
          value={formData.documentType} 
          onChange={(e) => updateField(null, 'documentType', e.target.value)}
          className="document-type-select"
        >
          <option value="quotation">📊 Quotation</option>
          <option value="proforma">📄 Proforma Invoice</option>
          <option value="purchase">🛒 Purchase Order</option>
        </select>
      </div>

      {/* Company Information */}
      <div className="form-section">
        <h3>🏢 Company Information</h3>
        <div className="form-grid">
          <input
            type="text"
            placeholder="Company Name"
            value={formData.companyInfo.name}
            onChange={(e) => updateField('companyInfo', 'name', e.target.value)}
          />
          <textarea
            placeholder="Company Address"
            value={formData.companyInfo.address}
            onChange={(e) => updateField('companyInfo', 'address', e.target.value)}
          />
          <input
            type="text"
            placeholder="CIN Number"
            value={formData.companyInfo.cin}
            onChange={(e) => updateField('companyInfo', 'cin', e.target.value)}
          />
          <input
            type="text"
            placeholder="GST Number"
            value={formData.companyInfo.gst}
            onChange={(e) => updateField('companyInfo', 'gst', e.target.value)}
          />
          <input
            type="text"
            placeholder="Website"
            value={formData.companyInfo.website}
            onChange={(e) => updateField('companyInfo', 'website', e.target.value)}
          />
        </div>
      </div>

      {/* Customer Information */}
      <div className="form-section">
        <h3>👤 Customer Information</h3>
        <div className="form-grid">
          <input
            type="text"
            placeholder="Customer Name"
            value={formData.customerInfo.name}
            onChange={(e) => updateField('customerInfo', 'name', e.target.value)}
          />
          <textarea
            placeholder="Customer Address"
            value={formData.customerInfo.address}
            onChange={(e) => updateField('customerInfo', 'address', e.target.value)}
          />
          <input
            type="text"
            placeholder="Contact Person"
            value={formData.customerInfo.contactPerson}
            onChange={(e) => updateField('customerInfo', 'contactPerson', e.target.value)}
          />
          <input
            type="text"
            placeholder="Contact Number"
            value={formData.customerInfo.contactNo}
            onChange={(e) => updateField('customerInfo', 'contactNo', e.target.value)}
          />
          <input
            type="text"
            placeholder="Customer GST Number"
            value={formData.customerInfo.gst}
            onChange={(e) => updateField('customerInfo', 'gst', e.target.value)}
          />
          {formData.documentType === 'proforma' && (
            <input
              type="text"
              placeholder="Customer PO Number"
              value={formData.customerInfo.poNo}
              onChange={(e) => updateField('customerInfo', 'poNo', e.target.value)}
            />
          )}
        </div>
      </div>

      {/* Document Details */}
      <div className="form-section">
        <h3>📑 Document Details</h3>
        <div className="form-grid">
          <input
            type="text"
            placeholder="Document Number"
            value={formData.documentDetails.number}
            onChange={(e) => updateField('documentDetails', 'number', e.target.value)}
          />
          <input
            type="date"
            value={formData.documentDetails.date}
            onChange={(e) => updateField('documentDetails', 'date', e.target.value)}
          />
          {formData.documentType === 'purchase' && (
            <input
              type="text"
              placeholder="Supplier Reference"
              value={formData.documentDetails.supplierRef}
              onChange={(e) => updateField('documentDetails', 'supplierRef', e.target.value)}
            />
          )}
        </div>
      </div>

      {/* Items Section */}
      <div className="form-section">
        <h3>📦 Items</h3>
        <div className="items-container">
          <div className="items-header">
            <span>Sr.</span>
            <span>Description</span>
            <span>HSN Code</span>
            <span>Quantity</span>
            <span>Rate (₹)</span>
            <span>Amount (₹)</span>
            <span>Action</span>
          </div>
          
          {formData.items.map((item, index) => (
            <div key={index} className="item-row">
              <span className="item-sr">{item.srNo}</span>
              <input
                type="text"
                placeholder="Item description"
                value={item.description}
                onChange={(e) => updateItem(index, 'description', e.target.value)}
                className="item-input description-input"
              />
              <input
                type="text"
                placeholder="HSN Code"
                value={item.hsn}
                onChange={(e) => updateItem(index, 'hsn', e.target.value)}
                className="item-input hsn-input"
              />
              <input
                type="number"
                placeholder="Qty"
                value={item.quantity}
                onChange={(e) => updateItem(index, 'quantity', e.target.value)}
                className="item-input qty-input"
                min="0"
                step="1"
              />
              <input
                type="number"
                placeholder="Rate"
                value={item.rate}
                onChange={(e) => updateItem(index, 'rate', e.target.value)}
                className="item-input rate-input"
                min="0"
                step="0.01"
              />
              <span className="item-amount">₹{(parseFloat(item.amount) || 0).toFixed(2)}</span>
              <button 
                type="button" 
                onClick={() => removeItem(index)}
                className="remove-btn"
                title="Remove item"
              >
                🗑️
              </button>
            </div>
          ))}
        </div>
        
        <button type="button" onClick={addItem} className="add-item-btn">
          ➕ Add Item
        </button>
      </div>

      {/* Totals Display */}
      <div className="form-section">
        <h3>💰 Totals</h3>
        <div className="totals-display">
          <div><span>Subtotal:</span><span>₹{totals.subtotal.toFixed(2)}</span></div>
          <div><span>CGST (9%):</span><span>₹{totals.cgst.toFixed(2)}</span></div>
          <div><span>SGST (9%):</span><span>₹{totals.sgst.toFixed(2)}</span></div>
          <div className="grand-total"><span>Grand Total:</span><span>₹{totals.total.toFixed(2)}</span></div>
        </div>
      </div>

      {/* Terms & Conditions */}
      <div className="form-section">
        <h3>📜 Terms & Conditions</h3>
        <div className="form-grid">
          <textarea
            placeholder="Payment Terms"
            value={formData.terms.payment}
            onChange={(e) => updateField('terms', 'payment', e.target.value)}
          />
          <textarea
            placeholder="Tax Terms"
            value={formData.terms.taxes}
            onChange={(e) => updateField('terms', 'taxes', e.target.value)}
          />
          <input
            type="text"
            placeholder="Warranty"
            value={formData.terms.warranty}
            onChange={(e) => updateField('terms', 'warranty', e.target.value)}
          />
          <textarea
            placeholder="Delivery Terms"
            value={formData.terms.delivery}
            onChange={(e) => updateField('terms', 'delivery', e.target.value)}
          />
        </div>
      </div>

      {/* Bank Details */}
      <div className="form-section">
        <h3>🏦 Bank Details</h3>
        <div className="form-grid">
          <input
            type="text"
            placeholder="Account Type"
            value={formData.bankDetails.accountType}
            onChange={(e) => updateField('bankDetails', 'accountType', e.target.value)}
          />
          <input
            type="text"
            placeholder="Bank Name"
            value={formData.bankDetails.bankName}
            onChange={(e) => updateField('bankDetails', 'bankName', e.target.value)}
          />
          <input
            type="text"
            placeholder="Branch"
            value={formData.bankDetails.branch}
            onChange={(e) => updateField('bankDetails', 'branch', e.target.value)}
          />
          <input
            type="text"
            placeholder="Account Number"
            value={formData.bankDetails.accountNo}
            onChange={(e) => updateField('bankDetails', 'accountNo', e.target.value)}
          />
          <input
            type="text"
            placeholder="IFSC Code"
            value={formData.bankDetails.ifscCode}
            onChange={(e) => updateField('bankDetails', 'ifscCode', e.target.value)}
          />
        </div>
      </div>
    </div>
  );
};

export default DocumentForm;
