// src/components/DocumentPreview.js
import React from 'react';

const DocumentPreview = ({ formData }) => {
  const calculateTotals = () => {
    const subtotal = formData.items.reduce((sum, item) => {
      const amount = parseFloat(item.amount) || 0;
      return sum + amount;
    }, 0);
    const cgst = subtotal * 0.09;
    const sgst = subtotal * 0.09;
    const total = subtotal + cgst + sgst;
    return { subtotal, cgst, sgst, total };
  };

  // Number to words conversion - Indian format
  const numberToWords = (amount) => {
    if (amount === 0) return "Zero Only";
    
    const ones = ["", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine"];
    const teens = ["Ten", "Eleven", "Twelve", "Thirteen", "Fourteen", "Fifteen", "Sixteen", "Seventeen", "Eighteen", "Nineteen"];
    const tens = ["", "", "Twenty", "Thirty", "Forty", "Fifty", "Sixty", "Seventy", "Eighty", "Ninety"];

    const convertGroup = (num) => {
      let result = "";
      if (num >= 100) {
        result += ones[Math.floor(num / 100)] + " Hundred ";
        num %= 100;
      }
      if (num >= 20) {
        result += tens[Math.floor(num / 10)];
        if (num % 10 !== 0) {
          result += " " + ones[num % 10];
        }
      } else if (num >= 10) {
        result += teens[num - 10];
      } else if (num > 0) {
        result += ones[num];
      }
      return result.trim();
    };

    let number = Math.round(amount);
    let result = "";

    if (number >= 10000000) {
      const crores = Math.floor(number / 10000000);
      result += convertGroup(crores) + " Crore ";
      number %= 10000000;
    }

    if (number >= 100000) {
      const lakhs = Math.floor(number / 100000);
      result += convertGroup(lakhs) + " Lakh ";
      number %= 100000;
    }

    if (number >= 1000) {
      const thousands = Math.floor(number / 1000);
      result += convertGroup(thousands) + " Thousand ";
      number %= 1000;
    }

    if (number > 0) {
      result += convertGroup(number);
    }

    return result.trim() + " Only";
  };

  const totals = calculateTotals();

  if (formData.documentType === 'quotation') {
    return (
      <div className="pako-quotation-template" id="document-preview">
        <div className="quotation-title-section">
          <h1>QUOTATION</h1>
        </div>
        
        <table className="pako-main-table">
          <tbody>
            {/* Company and Customer Info Row */}
            <tr>
              <td className="company-cell" colSpan="3">
                <strong>PAKO Technologies Private Limited</strong><br/>
                <span className="field-label">Address :</span> {formData.companyInfo.address}<br/>
                <span className="field-label">CIN :</span> {formData.companyInfo.cin}<br/>
                <span className="field-label">GST No. :</span> {formData.companyInfo.gst}<br/>
                <span className="field-label">Website :</span> {formData.companyInfo.website}
              </td>
              <td className="customer-cell" colSpan="3">
                <strong>{formData.customerInfo.name || 'CUSTOMER NAME'}</strong><br/>
                {formData.customerInfo.address}<br/>
                <span className="field-label">Contact Person:</span> {formData.customerInfo.contactPerson}<br/>
                <span className="field-label">Contact No. :</span> {formData.customerInfo.contactNo}<br/>
                <span className="field-label">GST No. :</span> {formData.customerInfo.gst || '-'}
              </td>
            </tr>
            
            {/* GST Row */}
            <tr>
              <td className="gst-cell" colSpan="3">
                <span className="field-label">GST No. :</span> {formData.companyInfo.gst}
              </td>
              <td className="gst-cell" colSpan="3">
                <span className="field-label">GST No. :</span> {formData.customerInfo.gst || '-'}
              </td>
            </tr>
            
            {/* Document Details Row */}
            <tr>
              <td className="doc-detail-cell" colSpan="2">
                <span className="field-label">Quotation No :</span> {formData.documentDetails.number}
              </td>
              <td className="doc-detail-cell" colSpan="2">
                <span className="field-label">Customer No :</span> {formData.customerInfo.customerNo || '-'}
              </td>
              <td className="doc-detail-cell" colSpan="2">
                <span className="field-label">Date :</span> {formData.documentDetails.date}
              </td>
            </tr>
            
            {/* Date Row */}
            <tr>
              <td className="date-cell" colSpan="2">
                <span className="field-label">Date :</span> {formData.documentDetails.date}
              </td>
              <td className="date-cell" colSpan="2">
                <span className="field-label">Date :</span> {formData.documentDetails.date}
              </td>
              <td className="date-cell" colSpan="2">
                <span className="field-label">Date :</span> {formData.documentDetails.date}
              </td>
            </tr>
            
            {/* Items Header */}
            <tr className="items-header">
              <td className="header-sr">Sr. No.</td>
              <td className="header-desc">Description</td>
              <td className="header-empty"></td>
              <td className="header-qty">Qty.</td>
              <td className="header-rate">Rate</td>
              <td className="header-amount">Amount</td>
            </tr>
            
            {/* Item Rows */}
            {formData.items.map((item, index) => {
              const rate = parseFloat(item.rate) || 0;
              const amount = parseFloat(item.amount) || 0;
              const quantity = parseFloat(item.quantity) || 0;
              
              return (
                <tr key={index} className="item-row">
                  <td className="item-sr">{String(item.srNo).padStart(2, '0')}</td>
                  <td className="item-desc">{item.description}</td>
                  <td className="item-hsn">{item.hsn}</td>
                  <td className="item-qty">{String(quantity).padStart(2, '0')}</td>
                  <td className="item-rate">{rate.toFixed(2)}</td>
                  <td className="item-amount">{amount.toLocaleString('en-IN', { minimumFractionDigits: 3, maximumFractionDigits: 3 })}</td>
                </tr>
              );
            })}
            
            {/* Empty rows for spacing */}
            <tr className="empty-row">
              <td colSpan="6"></td>
            </tr>
            <tr className="empty-row">
              <td colSpan="4"></td>
              <td className="total-label">Total :</td>
              <td className="total-value">{totals.subtotal.toFixed(2)}</td>
            </tr>
            <tr className="tax-row">
              <td colSpan="4"></td>
              <td className="tax-label">CGST 9.00 %</td>
              <td className="tax-value">{totals.cgst.toFixed(2)}</td>
            </tr>
            <tr className="tax-row">
              <td colSpan="4"></td>
              <td className="tax-label">SGST 9.00 %</td>
              <td className="tax-value">{totals.sgst.toFixed(2)}</td>
            </tr>
            <tr className="grand-total-row">
              <td colSpan="4"></td>
              <td className="grand-total-label">Grand Total:</td>
              <td className="grand-total-value">{totals.total.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
            </tr>
            
            {/* Amount in Words */}
            <tr className="amount-words-row">
              <td colSpan="6" className="amount-words">
                <span className="field-label">Amount (in words) :</span> {numberToWords(totals.total)}
              </td>
            </tr>
            
            {/* Terms and Bank Details */}
            <tr className="terms-bank-row">
              <td colSpan="3" className="terms-cell">
                <strong>Terms &amp; Conditions</strong><br/>
                <strong>Payment :</strong> {formData.terms.payment}<br/>
                <strong>Taxes :</strong> {formData.terms.taxes}<br/>
                <strong>Warranty :</strong> {formData.terms.warranty}<br/>
                <strong>Delivery :</strong> {formData.terms.delivery}<br/>
                <em>Note: Please sign back for re-confirmation, thanks in advance.</em>
              </td>
              <td colSpan="3" className="bank-cell">
                <strong>Bank Details: PAKO Technologies Private Limited</strong><br/>
                <strong>Account Type :</strong> {formData.bankDetails.accountType}<br/>
                <strong>Bank Name :</strong> {formData.bankDetails.bankName}<br/>
                <strong>Branch :</strong> {formData.bankDetails.branch}<br/>
                <strong>Account No. :</strong> {formData.bankDetails.accountNo}<br/>
                <strong>IFSC Code :</strong> {formData.bankDetails.ifscCode}
              </td>
            </tr>
            
            {/* Signature */}
            <tr className="signature-row">
              <td className="signature-left">Authorised Signatory</td>
              <td colSpan="5"></td>
            </tr>
          </tbody>
        </table>
        
        <div className="footer-note">
          This is computer Generated Order Acceptance Form, No signature required.
        </div>
      </div>
    );
  }

  // Add other template types here...
  return <div className="document-preview">Template preview for {formData.documentType}</div>;
};

export default DocumentPreview;
