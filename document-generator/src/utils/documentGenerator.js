// src/utils/documentGenerator.js
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import { saveAs } from 'file-saver';
import { Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell } from 'docx';

// Helper function for number to words conversion - Indian format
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

// Calculate totals helper
const calculateTotals = (items) => {
  const subtotal = items.reduce((sum, item) => {
    const amount = parseFloat(item.amount) || 0;
    return sum + amount;
  }, 0);
  const cgst = subtotal * 0.09;
  const sgst = subtotal * 0.09;
  const total = subtotal + cgst + sgst;
  return { subtotal, cgst, sgst, total };
};

// NEW: Generate document using original template modification
export const generateFromTemplate = async (formData) => {
  try {
    const totals = calculateTotals(formData.items);
    
    // Prepare data for Python backend
    const templateData = {
      document_type: formData.documentType,
      customer_name: formData.customerInfo.name,
      customer_address: formData.customerInfo.address,
      contact_person: formData.customerInfo.contactPerson,
      contact_no: formData.customerInfo.contactNo,
      customer_gst: formData.customerInfo.gst,
      quotation_no: formData.documentDetails.number,
      proforma_no: formData.documentDetails.number,
      po_no: formData.documentDetails.number,
      po_date: formData.documentDetails.date,
      date: formData.documentDetails.date,
      supplier_ref: formData.documentDetails.supplierRef,
      
      // Item details (taking first item for now)
      item_description: formData.items[0]?.description || '',
      quantity: formData.items[0]?.quantity?.toString() || '0',
      rate: formData.items[0]?.rate?.toString() || '0',
      hsn_code: formData.items[0]?.hsn || '',
      
      // Calculated amounts
      amount: totals.subtotal.toLocaleString('en-IN', { minimumFractionDigits: 3, maximumFractionDigits: 3 }),
      total: totals.subtotal.toFixed(2),
      cgst: totals.cgst.toFixed(2),
      sgst: totals.sgst.toFixed(2),
      grand_total: totals.total.toFixed(2),
      amount_in_words: numberToWords(totals.total),
      
      // Additional fields for different document types
      customer_po_no: formData.customerInfo.poNo,
      supplier_name: formData.customerInfo.name,
      supplier_address: formData.customerInfo.address
    };

    // Call Python backend API
    const response = await fetch('http://localhost:5000/api/generate-template', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(templateData)
    });

    if (response.ok) {
      const blob = await response.blob();
      const filename = `${formData.documentType}_${formData.documentDetails.number || 'draft'}_template_${Date.now()}.docx`;
      
      // Create download link
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
      
      return true;
    } else {
      console.error('Failed to generate document from template');
      return false;
    }
  } catch (error) {
    console.error('Error calling template generation API:', error);
    return false;
  }
};

// PDF Generation Function (existing)
export const generatePDF = async (formData) => {
  let element = document.getElementById('document-preview');
  let wasTemporary = false;
  
  if (!element) {
    const tempContainer = document.createElement('div');
    tempContainer.id = 'temp-document-preview';
    tempContainer.style.position = 'absolute';
    tempContainer.style.left = '-9999px';
    tempContainer.style.top = '-9999px';
    tempContainer.style.width = '210mm';
    tempContainer.style.background = 'white';
    tempContainer.style.padding = '40px';
    tempContainer.innerHTML = createPreviewHTML(formData);
    document.body.appendChild(tempContainer);
    element = tempContainer;
    wasTemporary = true;
  }
  
  try {
    const canvas = await html2canvas(element, {
      scale: 2,
      useCORS: true,
      allowTaint: true,
      backgroundColor: '#ffffff'
    });
    
    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF('p', 'mm', 'a4');
    const imgWidth = 210;
    const pageHeight = 295;
    const imgHeight = (canvas.height * imgWidth) / canvas.width;
    let heightLeft = imgHeight;
    let position = 0;
    
    pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
    heightLeft -= pageHeight;
    
    while (heightLeft >= 0) {
      position = heightLeft - imgHeight;
      pdf.addPage();
      pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;
    }
    
    const fileName = `${formData.documentType}_${formData.documentDetails.number || 'draft'}_${Date.now()}.pdf`;
    pdf.save(fileName);
  } finally {
    if (wasTemporary && element) {
      document.body.removeChild(element);
    }
  }
};

// DOCX Generation Function (existing)
export const generateDOCX = async (formData) => {
  const totals = calculateTotals(formData.items);
  const documentTitle = formData.documentType === 'quotation' ? 'QUOTATION' : 
                       formData.documentType === 'proforma' ? 'PROFORMA INVOICE' : 'PURCHASE ORDER';

  const itemRows = formData.items.map(item => {
    const rate = parseFloat(item.rate) || 0;
    const amount = parseFloat(item.amount) || 0;
    const quantity = parseFloat(item.quantity) || 0;
    
    return new TableRow({
      children: [
        new TableCell({ children: [new Paragraph(item.srNo.toString())] }),
        new TableCell({ children: [new Paragraph(item.description)] }),
        new TableCell({ children: [new Paragraph(item.hsn)] }),
        new TableCell({ children: [new Paragraph(quantity.toString())] }),
        new TableCell({ children: [new Paragraph(`₹${rate.toFixed(2)}`)] }),
        new TableCell({ children: [new Paragraph(`₹${amount.toFixed(2)}`)] })
      ]
    });
  });

  const doc = new Document({
    sections: [{
      children: [
        new Paragraph({
          children: [
            new TextRun({
              text: documentTitle,
              bold: true,
              size: 24
            })
          ]
        }),
        new Paragraph(""),
        new Paragraph({
          children: [
            new TextRun({
              text: formData.companyInfo.name,
              bold: true,
              size: 16
            })
          ]
        }),
        new Paragraph(formData.companyInfo.address),
        new Paragraph(`CIN: ${formData.companyInfo.cin}`),
        new Paragraph(`GST No.: ${formData.companyInfo.gst}`),
        new Paragraph(`Website: ${formData.companyInfo.website}`),
        new Paragraph(""),
        new Paragraph({
          children: [
            new TextRun({
              text: "Customer Details:",
              bold: true
            })
          ]
        }),
        new Paragraph(formData.customerInfo.name),
        new Paragraph(formData.customerInfo.address),
        new Paragraph(`Contact Person: ${formData.customerInfo.contactPerson}`),
        new Paragraph(`Contact No.: ${formData.customerInfo.contactNo}`),
        new Paragraph(`GST No.: ${formData.customerInfo.gst}`),
        new Paragraph(""),
        new Paragraph(`${documentTitle} No: ${formData.documentDetails.number}`),
        new Paragraph(`Date: ${formData.documentDetails.date}`),
        new Paragraph(""),
        new Table({
          rows: [
            new TableRow({
              children: [
                new TableCell({ children: [new Paragraph("Sr. No.")] }),
                new TableCell({ children: [new Paragraph("Description")] }),
                new TableCell({ children: [new Paragraph("HSN")] }),
                new TableCell({ children: [new Paragraph("Qty.")] }),
                new TableCell({ children: [new Paragraph("Rate")] }),
                new TableCell({ children: [new Paragraph("Amount")] })
              ]
            }),
            ...itemRows
          ]
        }),
        new Paragraph(""),
        new Paragraph(`Total: ₹${totals.subtotal.toFixed(2)}`),
        new Paragraph(`CGST 9%: ₹${totals.cgst.toFixed(2)}`),
        new Paragraph(`SGST 9%: ₹${totals.sgst.toFixed(2)}`),
        new Paragraph({
          children: [
            new TextRun({
              text: `Grand Total: ₹${totals.total.toFixed(2)}`,
              bold: true
            })
          ]
        }),
        new Paragraph(`Amount in words: ${numberToWords(totals.total)}`),
        new Paragraph(""),
        new Paragraph({
          children: [
            new TextRun({
              text: "Terms & Conditions:",
              bold: true
            })
          ]
        }),
        new Paragraph(`Payment: ${formData.terms.payment}`),
        new Paragraph(`Taxes: ${formData.terms.taxes}`),
        new Paragraph(`Warranty: ${formData.terms.warranty}`),
        new Paragraph(`Delivery: ${formData.terms.delivery}`),
        new Paragraph(""),
        new Paragraph({
          children: [
            new TextRun({
              text: `Bank Details: ${formData.companyInfo.name}`,
              bold: true
            })
          ]
        }),
        new Paragraph(`Account Type: ${formData.bankDetails.accountType}`),
        new Paragraph(`Bank Name: ${formData.bankDetails.bankName}`),
        new Paragraph(`Branch: ${formData.bankDetails.branch}`),
        new Paragraph(`Account No.: ${formData.bankDetails.accountNo}`),
        new Paragraph(`IFSC Code: ${formData.bankDetails.ifscCode}`),
        new Paragraph(""),
        new Paragraph("Authorised Signatory"),
        new Paragraph("This is computer Generated Order Acceptance Form, No signature required.")
      ]
    }]
  });

  const buffer = await Packer.toBuffer(doc);
  const fileName = `${formData.documentType}_${formData.documentDetails.number || 'draft'}_${Date.now()}.docx`;
  saveAs(new Blob([buffer]), fileName);
};

// Helper function to create preview HTML for PDF generation (existing)
const createPreviewHTML = (formData) => {
  const totals = calculateTotals(formData.items);

  const itemsHTML = formData.items.map(item => {
    const rate = parseFloat(item.rate) || 0;
    const amount = parseFloat(item.amount) || 0;
    const quantity = parseFloat(item.quantity) || 0;
    
    return `
      <tr style="text-align: center;">
        <td style="border: 1px solid #000; padding: 8px;">${String(item.srNo).padStart(2, '0')}</td>
        <td style="border: 1px solid #000; padding: 8px; text-align: left;">${item.description}</td>
        <td style="border: 1px solid #000; padding: 8px;">${item.hsn}</td>
        <td style="border: 1px solid #000; padding: 8px;">${String(quantity).padStart(2, '0')}</td>
        <td style="border: 1px solid #000; padding: 8px; text-align: right;">${rate.toFixed(2)}</td>
        <td style="border: 1px solid #000; padding: 8px; text-align: right;">${amount.toLocaleString('en-IN', { minimumFractionDigits: 3, maximumFractionDigits: 3 })}</td>
      </tr>
    `;
  }).join('');

  return `
    <div style="font-family: Arial, sans-serif; background: white; padding: 20px; font-size: 11px;">
      <div style="text-align: center; margin-bottom: 20px;">
        <h1 style="font-size: 24px; font-weight: bold; margin: 0;">QUOTATION</h1>
      </div>
      
      <table style="width: 100%; border-collapse: collapse; border: 2px solid #000;">
        <tr>
          <td style="border: 1px solid #000; padding: 10px; background: #f8f8f8;" colspan="3">
            <strong>PAKO Technologies Private Limited</strong><br/>
            Address: ${formData.companyInfo.address}<br/>
            CIN: ${formData.companyInfo.cin}<br/>
            GST No.: ${formData.companyInfo.gst}<br/>
            Website: ${formData.companyInfo.website}
          </td>
          <td style="border: 1px solid #000; padding: 10px; background: #f8f8f8;" colspan="3">
            <strong>${formData.customerInfo.name || 'CUSTOMER NAME'}</strong><br/>
            ${formData.customerInfo.address}<br/>
            Contact Person: ${formData.customerInfo.contactPerson}<br/>
            Contact No.: ${formData.customerInfo.contactNo}<br/>
            GST No.: ${formData.customerInfo.gst || '-'}
          </td>
        </tr>
        
        <tr>
          <td style="border: 1px solid #000; padding: 10px; background: #f5f5f5; font-weight: bold;" colspan="3">
            GST No.: ${formData.companyInfo.gst}
          </td>
          <td style="border: 1px solid #000; padding: 10px; background: #f5f5f5; font-weight: bold;" colspan="3">
            GST No.: ${formData.customerInfo.gst || '-'}
          </td>
        </tr>
        
        <tr>
          <td style="border: 1px solid #000; padding: 10px; background: #f0f0f0; font-weight: bold; text-align: center;" colspan="2">
            Quotation No: ${formData.documentDetails.number}
          </td>
          <td style="border: 1px solid #000; padding: 10px; background: #f0f0f0; font-weight: bold; text-align: center;" colspan="2">
            Customer No: ${formData.customerInfo.customerNo || '-'}
          </td>
          <td style="border: 1px solid #000; padding: 10px; background: #f0f0f0; font-weight: bold; text-align: center;" colspan="2">
            Date: ${formData.documentDetails.date}
          </td>
        </tr>
        
        <tr>
          <td style="border: 1px solid #000; padding: 10px; background: #f0f0f0; font-weight: bold; text-align: center;" colspan="2">
            Date: ${formData.documentDetails.date}
          </td>
          <td style="border: 1px solid #000; padding: 10px; background: #f0f0f0; font-weight: bold; text-align: center;" colspan="2">
            Date: ${formData.documentDetails.date}
          </td>
          <td style="border: 1px solid #000; padding: 10px; background: #f0f0f0; font-weight: bold; text-align: center;" colspan="2">
            Date: ${formData.documentDetails.date}
          </td>
        </tr>
        
        <tr style="background: #d0d0d0; font-weight: bold; text-align: center;">
          <td style="border: 1px solid #000; padding: 10px;">Sr. No.</td>
          <td style="border: 1px solid #000; padding: 10px;">Description</td>
          <td style="border: 1px solid #000; padding: 10px;"></td>
          <td style="border: 1px solid #000; padding: 10px;">Qty.</td>
          <td style="border: 1px solid #000; padding: 10px;">Rate</td>
          <td style="border: 1px solid #000; padding: 10px;">Amount</td>
        </tr>
        
        ${itemsHTML}
        
        <tr>
          <td colspan="4" style="border: none;"></td>
          <td style="border: 1px solid #000; padding: 8px; background: #f0f0f0; font-weight: bold; text-align: right;">Total:</td>
          <td style="border: 1px solid #000; padding: 8px; background: #f0f0f0; font-weight: bold; text-align: right;">${totals.subtotal.toFixed(2)}</td>
        </tr>
        
        <tr>
          <td colspan="4" style="border: none;"></td>
          <td style="border: 1px solid #000; padding: 8px; background: #f0f0f0; font-weight: bold; text-align: right;">CGST 9.00%</td>
          <td style="border: 1px solid #000; padding: 8px; background: #f0f0f0; font-weight: bold; text-align: right;">${totals.cgst.toFixed(2)}</td>
        </tr>
        
        <tr>
          <td colspan="4" style="border: none;"></td>
          <td style="border: 1px solid #000; padding: 8px; background: #f0f0f0; font-weight: bold; text-align: right;">SGST 9.00%</td>
          <td style="border: 1px solid #000; padding: 8px; background: #f0f0f0; font-weight: bold; text-align: right;">${totals.sgst.toFixed(2)}</td>
        </tr>
        
        <tr style="background: #e8e8e8;">
          <td colspan="4" style="border: none;"></td>
          <td style="border: 1px solid #000; padding: 8px; font-weight: bold; text-align: right;">Grand Total:</td>
          <td style="border: 1px solid #000; padding: 8px; font-weight: bold; text-align: right;">${totals.total.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
        </tr>
        
        <tr>
          <td colspan="6" style="border: 1px solid #000; padding: 12px; background: #f5f5f5; font-weight: bold;">
            Amount (in words): ${numberToWords(totals.total)}
          </td>
        </tr>
        
        <tr>
          <td colspan="3" style="border: 1px solid #000; padding: 12px; background: #f9f9f9; vertical-align: top;">
            <strong>Terms & Conditions</strong><br/>
            <strong>Payment:</strong> ${formData.terms.payment}<br/>
            <strong>Taxes:</strong> ${formData.terms.taxes}<br/>
            <strong>Warranty:</strong> ${formData.terms.warranty}<br/>
            <strong>Delivery:</strong> ${formData.terms.delivery}<br/>
            <em>Note: Please sign back for re-confirmation, thanks in advance.</em>
          </td>
          <td colspan="3" style="border: 1px solid #000; padding: 12px; background: #f0f8ff; vertical-align: top;">
            <strong>Bank Details: PAKO Technologies Private Limited</strong><br/>
            <strong>Account Type:</strong> ${formData.bankDetails.accountType}<br/>
            <strong>Bank Name:</strong> ${formData.bankDetails.bankName}<br/>
            <strong>Branch:</strong> ${formData.bankDetails.branch}<br/>
            <strong>Account No.:</strong> ${formData.bankDetails.accountNo}<br/>
            <strong>IFSC Code:</strong> ${formData.bankDetails.ifscCode}
          </td>
        </tr>
        
        <tr>
          <td style="border: 1px solid #000; padding: 20px; font-weight: bold;">Authorised Signatory</td>
          <td colspan="5" style="border: 1px solid #000; padding: 20px;"></td>
        </tr>
      </table>
      
      <div style="text-align: center; font-style: italic; font-size: 10px; margin-top: 10px;">
        This is computer Generated Order Acceptance Form, No signature required.
      </div>
    </div>
  `;
};
