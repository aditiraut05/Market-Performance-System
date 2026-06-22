from django.shortcuts import render
from dashboard.models import Performance

def daily_report(request):
    performances = Performance.objects.all()
    return render(request, 'reports/daily_report.html', {'performances': performances})

def monthly_report(request):
    # group by month logic
    return render(request, 'reports/monthly_report.html')

def region_report(request):
    # group by region logic
    return render(request, 'reports/region_report.html')
