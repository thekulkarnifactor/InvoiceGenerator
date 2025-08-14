# template_server.py
from flask import Flask, request, jsonify, send_file
from flask_cors import CORS
import os
import shutil
from docx import Document
from datetime import datetime
import tempfile

app = Flask(__name__)
CORS(app)

class PAKOTemplateModifier:
    def __init__(self):
        self.template_files = {
            'quotation': 'PAKO_QUOTATION_TEMPLATE.docx',
            'proforma': 'PROFORMA-INVOICE.docx',
            'purchase': 'PURCHASE-ORDER.docx'
        }
    
    def modify_quotation_template(self, new_data, output_filename):
        """Modify quotation template with new data"""
        template_path = self.template_files['quotation']
        
        if not os.path.exists(template_path):
            return None
            
        # Create a copy of the template
        shutil.copy2(template_path, output_filename)
        
        # Open the copied document
        doc = Document(output_filename)
        
        # Find and replace text in tables
        for table in doc.tables:
            for row in table.rows:
                for cell in row.cells:
                    # Replace customer information
                    if "SAGAR ENTERPRISES" in cell.text:
                        cell.text = cell.text.replace("SAGAR ENTERPRISES", new_data.get('customer_name', 'SAGAR ENTERPRISES'))
                    
                    if "India" in cell.text and "SAGAR ENTERPRISES" in cell.text:
                        cell.text = cell.text.replace("India", new_data.get('customer_address', 'India'))
                    
                    if "Sagar Zende" in cell.text:
                        cell.text = cell.text.replace("Sagar Zende", new_data.get('contact_person', 'Sagar Zende'))
                    
                    if "8999937138" in cell.text:
                        cell.text = cell.text.replace("8999937138", new_data.get('contact_no', '8999937138'))
                    
                    # Replace document details
                    if "PTPL/2024-2025/003" in cell.text:
                        cell.text = cell.text.replace("PTPL/2024-2025/003", new_data.get('quotation_no', 'PTPL/2024-2025/003'))
                    
                    if "09/09/2024" in cell.text:
                        cell.text = cell.text.replace("09/09/2024", new_data.get('date', '09/09/2024'))
                    
                    if "03-09-2024" in cell.text:
                        cell.text = cell.text.replace("03-09-2024", new_data.get('date', '03-09-2024'))
                    
                    # Replace item details
                    if "SRAM 2MB PRETEC MAKE" in cell.text:
                        cell.text = cell.text.replace("SRAM 2MB PRETEC MAKE", new_data.get('item_description', 'SRAM 2MB PRETEC MAKE'))
                    
                    if "05" in cell.text and any("Qty" in str(c.text) for c in table.rows[0].cells):
                        cell.text = cell.text.replace("05", str(new_data.get('quantity', '05')))
                    
                    if "18900" in cell.text:
                        cell.text = cell.text.replace("18900", str(new_data.get('rate', '18900')))
                    
                    # Replace amounts
                    if "94,500.000" in cell.text:
                        cell.text = cell.text.replace("94,500.000", new_data.get('amount', '94,500.000'))
                    
                    if "94,500.00" in cell.text and "Total" in cell.text:
                        cell.text = cell.text.replace("94,500.00", new_data.get('total', '94,500.00'))
                    
                    if "8,505.00" in cell.text:
                        cell.text = cell.text.replace("8,505.00", new_data.get('cgst', '8,505.00'))
                    
                    if "1,11,510.00" in cell.text:
                        cell.text = cell.text.replace("1,11,510.00", new_data.get('grand_total', '1,11,510.00'))
                    
                    # Replace amount in words
                    if "One Lakh Eleven Thousand Five Hundred Ten Only" in cell.text:
                        cell.text = cell.text.replace("One Lakh Eleven Thousand Five Hundred Ten Only", 
                                                    new_data.get('amount_in_words', 'One Lakh Eleven Thousand Five Hundred Ten Only'))
        
        # Save the modified document
        doc.save(output_filename)
        return output_filename
    
    def modify_proforma_template(self, new_data, output_filename):
        """Modify proforma invoice template with new data"""
        template_path = self.template_files['proforma']
        
        if not os.path.exists(template_path):
            return None
            
        # Create a copy of the template
        shutil.copy2(template_path, output_filename)
        
        # Open the copied document
        doc = Document(output_filename)
        
        # Find and replace text similar to quotation
        for table in doc.tables:
            for row in table.rows:
                for cell in row.cells:
                    # Replace customer information
                    if "Anant Defense Systems Pvt Ltd" in cell.text:
                        cell.text = cell.text.replace("Anant Defense Systems Pvt Ltd", new_data.get('customer_name', 'Anant Defense Systems Pvt Ltd'))
                    
                    if "Gala No. 4, S.No 17/1B" in cell.text:
                        cell.text = cell.text.replace("Gala No. 4, S.No 17/1B, Pragati Industrial Complex, Behind Joshi Railway Museum, Kothrud, Pune-411038", 
                                                    new_data.get('customer_address', 'Gala No. 4, S.No 17/1B, Pragati Industrial Complex, Behind Joshi Railway Museum, Kothrud, Pune-411038'))
                    
                    if "Girish Butala" in cell.text:
                        cell.text = cell.text.replace("Girish Butala", new_data.get('contact_person', 'Girish Butala'))
                    
                    if "8380064747" in cell.text:
                        cell.text = cell.text.replace("8380064747", new_data.get('contact_no', '8380064747'))
                    
                    if "27AATCA2944H1ZC" in cell.text:
                        cell.text = cell.text.replace("27AATCA2944H1ZC", new_data.get('customer_gst', '27AATCA2944H1ZC'))
                    
                    # Replace document details
                    if "PTPL/2025-2026/018" in cell.text:
                        cell.text = cell.text.replace("PTPL/2025-2026/018", new_data.get('proforma_no', 'PTPL/2025-2026/018'))
                    
                    if "POBTS-25-26-00054.0" in cell.text:
                        cell.text = cell.text.replace("POBTS-25-26-00054.0", new_data.get('customer_po_no', 'POBTS-25-26-00054.0'))
                    
                    if "07-07-2025" in cell.text or "07/07/2025" in cell.text:
                        cell.text = cell.text.replace("07-07-2025", new_data.get('date', '07-07-2025'))
                        cell.text = cell.text.replace("07/07/2025", new_data.get('date', '07/07/2025'))
                    
                    # Replace item details
                    if "Disc Washer" in cell.text:
                        cell.text = cell.text.replace("Disc Washer", new_data.get('item_description', 'Disc Washer'))
                    
                    if "100000" in cell.text:
                        cell.text = cell.text.replace("100000", str(new_data.get('quantity', '100000')))
                    
                    if "22,442.00" in cell.text:
                        cell.text = cell.text.replace("22,442.00", new_data.get('rate', '22,442.00'))
        
        # Save the modified document
        doc.save(output_filename)
        return output_filename
    
    def modify_purchase_template(self, new_data, output_filename):
        """Modify purchase order template with new data"""
        template_path = self.template_files['purchase']
        
        if not os.path.exists(template_path):
            return None
            
        # Create a copy of the template
        shutil.copy2(template_path, output_filename)
        
        # Open the copied document
        doc = Document(output_filename)
        
        # Find and replace text similar to others
        for table in doc.tables:
            for row in table.rows:
                for cell in row.cells:
                    # Replace supplier information
                    if "LIAOCHENG COMMONRAIL I&E LTD" in cell.text:
                        cell.text = cell.text.replace("LIAOCHENG COMMONRAIL I&E LTD", new_data.get('supplier_name', 'LIAOCHENG COMMONRAIL I&E LTD'))
                    
                    if "BLDG 1-3-401 ERJIAN" in cell.text:
                        cell.text = cell.text.replace("BLDG 1-3-401 ERJIAN, YUXIN ST, LIAOCHENG, SHANGDONG, CHINA", 
                                                    new_data.get('supplier_address', 'BLDG 1-3-401 ERJIAN, YUXIN ST, LIAOCHENG, SHANGDONG, CHINA'))
                    
                    if "Mr.Li" in cell.text:
                        cell.text = cell.text.replace("Mr.Li", new_data.get('contact_person', 'Mr.Li'))
                    
                    # Replace document details
                    if "PTPL/2025-2026/A02" in cell.text:
                        cell.text = cell.text.replace("PTPL/2025-2026/A02", new_data.get('po_no', 'PTPL/2025-2026/A02'))
                    
                    if "04/08/2025" in cell.text:
                        cell.text = cell.text.replace("04/08/2025", new_data.get('po_date', '04/08/2025'))
                    
                    if "KR2506A" in cell.text:
                        cell.text = cell.text.replace("KR2506A", new_data.get('supplier_ref', 'KR2506A'))
                    
                    # Replace item details
                    if "SMALL DELIVERY VALVE FGS-00139" in cell.text:
                        cell.text = cell.text.replace("SMALL DELIVERY VALVE FGS-00139", new_data.get('item_description', 'SMALL DELIVERY VALVE FGS-00139'))
                    
                    if "84099949" in cell.text:
                        cell.text = cell.text.replace("84099949", new_data.get('hsn_code', '84099949'))
                    
                    if "4000" in cell.text and any("Quantity" in str(c.text) for c in table.rows[0].cells):
                        cell.text = cell.text.replace("4000", str(new_data.get('quantity', '4000')))
                    
                    if "2.50" in cell.text:
                        cell.text = cell.text.replace("2.50", str(new_data.get('rate', '2.50')))
                    
                    if "10,000" in cell.text and any("Amount" in str(c.text) for c in table.rows[0].cells):
                        cell.text = cell.text.replace("10,000", new_data.get('amount', '10,000'))
                    
                    # Replace amount in words
                    if "TEN THOUSAND ONLY" in cell.text:
                        cell.text = cell.text.replace("TEN THOUSAND ONLY", new_data.get('amount_in_words', 'TEN THOUSAND ONLY'))
        
        # Save the modified document
        doc.save(output_filename)
        return output_filename

modifier = PAKOTemplateModifier()

@app.route('/api/generate-template', methods=['POST'])
def generate_template():
    try:
        data = request.json
        document_type = data.get('document_type', 'quotation')
        
        # Create temporary file
        temp_file = tempfile.NamedTemporaryFile(delete=False, suffix='.docx')
        temp_filename = temp_file.name
        temp_file.close()
        
        # Generate modified document based on type
        if document_type == 'quotation':
            result_file = modifier.modify_quotation_template(data, temp_filename)
        elif document_type == 'proforma':
            result_file = modifier.modify_proforma_template(data, temp_filename)
        elif document_type == 'purchase':
            result_file = modifier.modify_purchase_template(data, temp_filename)
        else:
            return jsonify({'error': 'Invalid document type'}), 400
        
        if result_file:
            return send_file(
                result_file,
                as_attachment=True,
                download_name=f"{document_type}_{datetime.now().strftime('%Y%m%d_%H%M%S')}.docx",
                mimetype='application/vnd.openxmlformats-officedocument.wordprocessingml.document'
            )
        else:
            return jsonify({'error': 'Template file not found'}), 404
            
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/health', methods=['GET'])
def health_check():
    return jsonify({'status': 'Server is running', 'templates_available': list(modifier.template_files.keys())})

if __name__ == '__main__':
    print("🚀 PAKO Template Server Starting...")
    print("=" * 50)
    
    # Check if template files exist
    missing_files = []
    for doc_type, filename in modifier.template_files.items():
        if not os.path.exists(filename):
            missing_files.append(filename)
    
    if missing_files:
        print("❌ Missing template files:")
        for file in missing_files:
            print(f"   - {file}")
        print("\nPlease ensure all template files are in the same directory as this script.")
    else:
        print("✅ All template files found:")
        for doc_type, filename in modifier.template_files.items():
            print(f"   - {doc_type.title()}: {filename}")
    
    print(f"\n🌐 Server will run on: http://localhost:5000")
    print("📡 Available endpoints:")
    print("   - POST /api/generate-template")
    print("   - GET  /api/health")
    print("\n🔄 Starting Flask server...")
    
    app.run(debug=True, host='0.0.0.0', port=5000)
