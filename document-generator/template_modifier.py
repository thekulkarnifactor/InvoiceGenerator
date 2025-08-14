# template_modifier.py
import os
import shutil
from docx import Document
from docx.shared import Inches
from datetime import datetime
import json

class PAKOTemplateModifier:
    def __init__(self):
        self.template_files = {
            'quotation': 'PAKO_QUOTATION_TEMPLATE.docx',
            'proforma': 'PROFORMA-INVOICE.docx',
            'purchase': 'PURCHASE-ORDER.docx'
        }
        
    def modify_quotation_template(self, new_data, output_filename=None):
        """Modify quotation template with new data"""
        template_path = self.template_files['quotation']
        
        if not os.path.exists(template_path):
            print(f"❌ Template file not found: {template_path}")
            return None
            
        # Create a copy of the template
        if not output_filename:
            timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")
            output_filename = f"Modified_Quotation_{timestamp}.docx"
            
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
                    
                    if "05" in cell.text and "Qty" in str(table.rows[0].cells):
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
        print(f"✅ Modified quotation saved as: {output_filename}")
        return output_filename
    
    def modify_proforma_template(self, new_data, output_filename=None):
        """Modify proforma invoice template with new data"""
        template_path = self.template_files['proforma']
        
        if not os.path.exists(template_path):
            print(f"❌ Template file not found: {template_path}")
            return None
            
        # Create a copy of the template
        if not output_filename:
            timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")
            output_filename = f"Modified_Proforma_{timestamp}.docx"
            
        shutil.copy2(template_path, output_filename)
        
        # Open the copied document
        doc = Document(output_filename)
        
        # Find and replace text in tables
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
                        cell.text = cell.text.replace("POBTS-25-26-00054.0", new_data.get('po_no', 'POBTS-25-26-00054.0'))
                    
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
        print(f"✅ Modified proforma saved as: {output_filename}")
        return output_filename
    
    def modify_purchase_template(self, new_data, output_filename=None):
        """Modify purchase order template with new data"""
        template_path = self.template_files['purchase']
        
        if not os.path.exists(template_path):
            print(f"❌ Template file not found: {template_path}")
            return None
            
        # Create a copy of the template
        if not output_filename:
            timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")
            output_filename = f"Modified_Purchase_Order_{timestamp}.docx"
            
        shutil.copy2(template_path, output_filename)
        
        # Open the copied document
        doc = Document(output_filename)
        
        # Find and replace text in tables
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
                    
                    if "4000" in cell.text and "Quantity" in str(table.rows[0].cells):
                        cell.text = cell.text.replace("4000", str(new_data.get('quantity', '4000')))
                    
                    if "2.50" in cell.text:
                        cell.text = cell.text.replace("2.50", str(new_data.get('rate', '2.50')))
                    
                    if "10,000" in cell.text and "Amount" in str(table.rows[0].cells):
                        cell.text = cell.text.replace("10,000", new_data.get('amount', '10,000'))
                    
                    # Replace amount in words
                    if "TEN THOUSAND ONLY" in cell.text:
                        cell.text = cell.text.replace("TEN THOUSAND ONLY", new_data.get('amount_in_words', 'TEN THOUSAND ONLY'))
        
        # Save the modified document
        doc.save(output_filename)
        print(f"✅ Modified purchase order saved as: {output_filename}")
        return output_filename
    
    def create_sample_documents(self):
        """Create sample documents with modified data"""
        print("🔧 Creating Sample Modified Documents")
        print("=" * 50)
        
        # Sample quotation data
        quotation_data = {
            'customer_name': 'ABC TECHNOLOGIES PVT LTD',
            'customer_address': '123 Tech Park, Mumbai, Maharashtra - 400001',
            'contact_person': 'Rajesh Kumar',
            'contact_no': '9876543210',
            'quotation_no': 'PTPL/2024-2025/100',
            'date': '15/12/2024',
            'item_description': 'ADVANCED MICROCONTROLLER BOARD',
            'quantity': '10',
            'rate': '2500',
            'amount': '25,000.000',
            'total': '25,000.00',
            'cgst': '2,250.00',
            'grand_total': '29,500.00',
            'amount_in_words': 'Twenty Nine Thousand Five Hundred Only'
        }
        
        # Sample proforma data
        proforma_data = {
            'customer_name': 'XYZ DEFENSE SOLUTIONS PVT LTD',
            'customer_address': '456 Industrial Estate, Bangalore, Karnataka - 560001',
            'contact_person': 'Suresh Reddy',
            'contact_no': '9876543210',
            'customer_gst': '29ABCDE1234F1Z5',
            'proforma_no': 'PTPL/2025-2026/050',
            'po_no': 'XYZ-PO-2024-001',
            'date': '20/12/2024',
            'item_description': 'Precision Washers',
            'quantity': '50000',
            'rate': '15.50'
        }
        
        # Sample purchase order data
        purchase_data = {
            'supplier_name': 'GLOBAL COMPONENTS LTD',
            'supplier_address': '789 Manufacturing Hub, Shenzhen, Guangdong, China',
            'contact_person': 'Mr. Wang',
            'po_no': 'PTPL/2025-2026/B15',
            'po_date': '25/12/2024',
            'supplier_ref': 'GC2024X',
            'item_description': 'PRECISION VALVE ASSEMBLY V2',
            'hsn_code': '84099999',
            'quantity': '2000',
            'rate': '5.75',
            'amount': '11,500',
            'amount_in_words': 'ELEVEN THOUSAND FIVE HUNDRED ONLY'
        }
        
        # Generate modified documents
        quotation_file = self.modify_quotation_template(quotation_data)
        proforma_file = self.modify_proforma_template(proforma_data)
        purchase_file = self.modify_purchase_template(purchase_data)
        
        return {
            'quotation': quotation_file,
            'proforma': proforma_file,
            'purchase': purchase_file
        }

def main():
    """Main function to demonstrate template modification"""
    modifier = PAKOTemplateModifier()
    
    print("📄 PAKO Template Modifier")
    print("=" * 40)
    print("This tool modifies your existing PAKO templates with new data")
    print("while keeping the exact same design and structure.")
    print()
    
    # Check if template files exist
    missing_files = []
    for doc_type, filename in modifier.template_files.items():
        if not os.path.exists(filename):
            missing_files.append(filename)
    
    if missing_files:
        print("❌ Missing template files:")
        for file in missing_files:
            print(f"   - {file}")
        print("\nPlease ensure all template files are in the current directory.")
        return
    
    # Create sample modified documents
    generated_files = modifier.create_sample_documents()
    
    print("\n✨ Process completed successfully!")
    print("\n📁 Generated Files:")
    for doc_type, filename in generated_files.items():
        if filename:
            print(f"   📄 {doc_type.title()}: {filename}")
    
    print("\n💡 Usage Examples:")
    print("   - Open the generated files to see the modified data")
    print("   - Use the same structure to create your own modifications")
    print("   - All original formatting and design is preserved")

if __name__ == "__main__":
    main()
