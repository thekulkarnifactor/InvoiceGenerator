# template_reader.py - Run this first to extract template data
import json
import os
from datetime import datetime

class PAKOTemplateExtractor:
    def __init__(self):
        self.template_data = {
            "quotation": {
                "title": "QUOTATION",
                "company_info": {
                    "name": "PAKO Technologies Private Limited",
                    "address": "Plot No 73A, Shrishailya Banglow, Sahakarvund Society, Lane No 14, Ramkrushna Paramhans Nagar, Kothrud.",
                    "cin": "U72200PN2000PTC015172",
                    "gst": "27AACCP5437H1ZC",
                    "website": "www.pakoindia.com"
                },
                "customer_defaults": {
                    "name": "SAGAR ENTERPRISES",
                    "address": "India",
                    "contact_person": "Sagar Zende",
                    "contact_no": "8999937138",
                    "gst": "-"
                },
                "document_defaults": {
                    "quotation_no": "PTPL/2024-2025/003",
                    "date": "09/09/2024"
                },
                "sample_items": [
                    {
                        "sr_no": "01",
                        "description": "SRAM 2MB PRETEC MAKE",
                        "hsn": "",
                        "qty": "05",
                        "rate": "18900",
                        "amount": "94500.000"
                    }
                ],
                "terms": {
                    "payment": "100% Advance against Order Acceptance.",
                    "taxes": "18% GST Extra Or GST applicable as per Government Guidelines",
                    "warranty": "NA",
                    "delivery": "Within 15 Working Days from the date of receipt Advance"
                },
                "bank_details": {
                    "account_type": "CURRENT ACCOUNT",
                    "bank_name": "AXIS Bank Limited",
                    "branch": "Sinhgad Road, Pune 411030",
                    "account_no": "918020082396321",
                    "ifsc_code": "UTIB0000828"
                }
            },
            "proforma": {
                "title": "PROFORMA INVOICE",
                "company_info": {
                    "name": "PAKO Technologies Private Limited",
                    "address": "Plot No 73A, Shrishailya Banglow, Sahakarvund Society, Lane No 14, Ramakrishna Paramhans Nagar, Kothrud.",
                    "cin": "U72200PN2000PTC015172",
                    "gst": "27AACCP5437H1ZC",
                    "website": "www.pakoindia.com"
                },
                "customer_defaults": {
                    "name": "Anant Defense Systems Pvt Ltd",
                    "address": "Gala No. 4, S.No 17/1B, Pragati Industrial Complex, Behind Joshi Railway Museum, Kothrud, Pune-411038",
                    "contact_person": "Girish Butala",
                    "contact_no": "8380064747",
                    "gst": "27AATCA2944H1ZC"
                },
                "document_defaults": {
                    "proforma_no": "PTPL/2025-2026/018",
                    "customer_po_no": "POBTS-25-26-00054.0",
                    "date": "07/07/2025"
                },
                "sample_items": [
                    {
                        "sr_no": "01",
                        "description": "Disc Washer",
                        "qty": "100000",
                        "rate": "22442.00",
                        "amount": "2244200.00"
                    }
                ],
                "terms": {
                    "payment": "50% Advance against Order Acceptance.",
                    "taxes": "18% GST Extra Or GST applicable as per Government Guidelines",
                    "warranty": "1 year",
                    "delivery": "Within 8-10 Working Day from the date of receipt Advance"
                },
                "bank_details": {
                    "account_type": "CURRENT ACCOUNT",
                    "bank_name": "AXIS Bank Limited",
                    "branch": "Sinhgad Road, Pune 411030",
                    "account_no": "918020082396321",
                    "ifsc_code": "UTIB0000828"
                }
            },
            "purchase": {
                "title": "PURCHASE ORDER",
                "company_info": {
                    "name": "PAKO TECHNOLOGIES PRIVATE LIMITED",
                    "address": "Shrishailya Banglow, Plot No 73A, Sahakarvrund Society, Lane No. 14, Ramkrushna paramhans Nagar, Kothrud, Pune – 411 038 Maharashtra – India",
                    "gstin": "27AACCP5437H1ZC",
                    "pan": "AACCP5437H"
                },
                "supplier_defaults": {
                    "name": "LIAOCHENG COMMONRAIL I&E LTD",
                    "address": "BLDG 1-3-401 ERJIAN, YUXIN ST, LIAOCHENG, SHANGDONG, CHINA",
                    "contact_person": "Mr.Li"
                },
                "document_defaults": {
                    "po_no": "PTPL/2025-2026/A02",
                    "po_date": "04/08/2025",
                    "supplier_ref": "KR2506A",
                    "payment_terms": "100% Against BL"
                },
                "sample_items": [
                    {
                        "sr_no": "1",
                        "description": "SMALL DELIVERY VALVE FGS-00139",
                        "hsn": "84099949",
                        "quantity": "4000",
                        "rate": "2.50",
                        "uom": "NOS",
                        "amount": "10000"
                    }
                ],
                "terms": {
                    "delivery": "Against the receipt of Purchase Order.",
                    "delivery_address": "At Our Works.",
                    "price": "As per mutually agreed terms or Proforma Invoice.",
                    "warranty": "NA",
                    "payment_terms": "100% Against BL.",
                    "order_acceptance": "To be received within 3 days from the date of this Purchase Order, explicitly mentioning the delivery date."
                }
            }
        }

    def save_template_data(self):
        """Save template data to public folder for React app"""
        public_path = os.path.join("public", "templateData.json")
        src_path = os.path.join("src", "templateData.json")
        
        # Create directories if they don't exist
        os.makedirs("public", exist_ok=True)
        os.makedirs("src", exist_ok=True)
        
        # Save to both locations
        with open(public_path, 'w', encoding='utf-8') as f:
            json.dump(self.template_data, f, indent=2, ensure_ascii=False)
        
        with open(src_path, 'w', encoding='utf-8') as f:
            json.dump(self.template_data, f, indent=2, ensure_ascii=False)
        
        print(f"✅ Template data saved to {public_path} and {src_path}")
        return self.template_data

if __name__ == "__main__":
    print("🔍 PAKO Template Data Extractor")
    print("=" * 40)
    
    extractor = PAKOTemplateExtractor()
    data = extractor.save_template_data()
    
    print("\n📊 Template Data Summary:")
    for template_type in data:
        print(f"  - {template_type.upper()}: Ready")
    
    print("\n✨ Run 'npm start' to launch the React app!")
