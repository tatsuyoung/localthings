from datetime import date
from django.conf import settings


def copyright_year(request):
    return {
        'COPYRIGHT_YEAR': date.today().year
    }


def debug_mode(request):
    return {
        'DEBUG_MODE': settings.DEBUG
    }