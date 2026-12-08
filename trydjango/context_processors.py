from datetime import date

def copyright_year(request):
    return {
        'COPYRIGHT_YEAR': date.today().year
    }