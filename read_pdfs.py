import sys
import importlib

def extract_pdf_text(filepath):
    try:
        import PyPDF2
        with open(filepath, 'rb') as file:
            reader = PyPDF2.PdfReader(file)
            text = ""
            for page in reader.pages:
                text += page.extract_text() + "\n"
            return text
    except ImportError:
        pass
    
    try:
        import fitz # PyMuPDF
        doc = fitz.open(filepath)
        text = ""
        for page in doc:
            text += page.get_text() + "\n"
        return text
    except ImportError:
        pass
        
    return "Error: Could not import PyPDF2 or PyMuPDF (fitz)."

if __name__ == "__main__":
    for f in sys.argv[1:]:
        print(f"--- {f} ---")
        print(extract_pdf_text(f))
        print("\n\n")
