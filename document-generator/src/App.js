// src/App.js
import React, { useState, useEffect } from 'react';
import DocumentForm from './components/DocumentForm';
import DocumentPreview from './components/DocumentPreview';
import { generatePDF, generateDOCX, generateFromTemplate } from './utils/documentGenerator';
import templateData from './templateData.json';
import './App.css';

function App() {
  const [formData, setFormData] = useState({
    documentType: 'quotation',
    companyInfo: {
      name: 'PAKO Technologies Private Limited',
      address: 'Plot No 73A, Shrishailya Banglow, Sahakarvund Society, Lane No 14, Ramkrushna Paramhans Nagar, Kothrud.',
      cin: 'U72200PN2000PTC015172',
      gst: '27AACCP5437H1ZC',
      website: 'www.pakoindia.com'
    },
    customerInfo: {
      name: '',
      address: '',
      contactPerson: '',
      contactNo: '',
      gst: '',
      customerNo: '',
      poNo: ''
    },
    documentDetails: {
      number: '',
      date: new Date().toISOString().split('T')[0],
      supplierRef: ''
    },
    items: [{
      srNo: 1,
      description: '',
      quantity: 0,
      rate: 0,
      amount: 0,
      hsn: ''
    }],
    terms: {
      payment: '100% Advance against Order Acceptance',
      taxes: '18% GST Extra Or GST applicable as per Government Guidelines',
      warranty: 'NA',
      delivery: 'Within 15 Working Days from the date of receipt Advance'
    },
    bankDetails: {
      accountType: 'CURRENT ACCOUNT',
      bankName: 'AXIS Bank Limited',
      branch: 'Sinhgad Road, Pune 411030',
      accountNo: '918020082396321',
      ifscCode: 'UTIB0000828'
    }
  });

  const [previewMode, setPreviewMode] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);

  // Load template defaults when document type changes
  useEffect(() => {
    const templateDefaults = templateData[formData.documentType];
    if (templateDefaults) {
      setFormData(prev => ({
        ...prev,
        companyInfo: templateDefaults.company_info || prev.companyInfo,
        terms: templateDefaults.terms || prev.terms,
        bankDetails: templateDefaults.bank_details || prev.bankDetails
      }));
    }
  }, [formData.documentType]);

  const handleFormChange = (newData) => {
    setFormData(newData);
  };

  const handleGeneratePDF = async () => {
    try {
      setIsGenerating(true);
      await generatePDF(formData);
      alert('PDF generated successfully!');
    } catch (error) {
      console.error('Error generating PDF:', error);
      alert('Error generating PDF: ' + error.message);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleGenerateDOCX = async () => {
    try {
      setIsGenerating(true);
      await generateDOCX(formData);
      alert('DOCX generated successfully!');
    } catch (error) {
      console.error('Error generating DOCX:', error);
      alert('Error generating DOCX: ' + error.message);
    } finally {
      setIsGenerating(false);
    }
  };

  // NEW: Generate using original template modification
  const handleGenerateFromTemplate = async () => {
    try {
      setIsGenerating(true);
      const success = await generateFromTemplate(formData);
      if (success) {
        alert('Document generated from original template successfully!');
      } else {
        alert('Error: Could not generate document from template. Make sure Python backend is running.');
      }
    } catch (error) {
      console.error('Error generating from template:', error);
      alert('Error generating from template: ' + error.message);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="App">
      <header className="app-header">
        <h1>PAKO Technologies Document Generator</h1>
        <p>Generate Quotations, Proforma Invoices, and Purchase Orders</p>
      </header>
      
      <main className="main-content">
        <div className="controls">
          <button 
            className={`tab-button ${!previewMode ? 'active' : ''}`}
            onClick={() => setPreviewMode(false)}
          >
            📝 Form
          </button>
          <button 
            className={`tab-button ${previewMode ? 'active' : ''}`}
            onClick={() => setPreviewMode(true)}
          >
            👁️ Preview
          </button>
        </div>

        {!previewMode ? (
          <DocumentForm 
            formData={formData} 
            onChange={handleFormChange} 
          />
        ) : (
          <DocumentPreview formData={formData} />
        )}

        <div className="generate-buttons">
          <button 
            className="generate-btn template-btn"
            onClick={handleGenerateFromTemplate}
            disabled={isGenerating}
            title="Generate using your original PAKO template files"
          >
            {isGenerating ? '⏳ Generating...' : '📄 Generate from Original Template'}
          </button>
          <button 
            className="generate-btn pdf-btn"
            onClick={handleGeneratePDF}
            disabled={isGenerating}
          >
            {isGenerating ? '⏳ Generating...' : '📄 Generate PDF'}
          </button>
          <button 
            className="generate-btn docx-btn"
            onClick={handleGenerateDOCX}
            disabled={isGenerating}
          >
            {isGenerating ? '⏳ Generating...' : '📝 Generate DOCX'}
          </button>
        </div>
      </main>

      <footer className="app-footer">
        <p>© 2024 PAKO Technologies Private Limited</p>
      </footer>
    </div>
  );
}

export default App;
