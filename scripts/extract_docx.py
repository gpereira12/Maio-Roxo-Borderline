import sys
try:
    from docx import Document
    def extract_text(file_path):
        doc = Document(file_path)
        full_text = []
        for para in doc.paragraphs:
            full_text.append(para.text)
        return '\n'.join(full_text)

    if __name__ == "__main__":
        print(extract_text(sys.argv[1]))
except ImportError:
    print("Error: python-docx not installed")
