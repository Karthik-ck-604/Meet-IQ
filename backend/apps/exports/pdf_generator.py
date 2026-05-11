import os
from django.template.loader import render_to_string
from django.utils import timezone
from weasyprint import HTML
import tempfile

def generate_meeting_pdf(meeting):
    """
    Generates a PDF report for a meeting using WeasyPrint.
    """
    context = {
        'meeting': meeting,
        'now': timezone.now()
    }
    
    # Render HTML from template
    html_string = render_to_string('pdf_report.html', context)
    
    # Create a temporary file to store the PDF
    with tempfile.NamedTemporaryFile(suffix='.pdf', delete=False) as output:
        HTML(string=html_string).write_pdf(output.name)
        pdf_path = output.name
        
    return pdf_path
