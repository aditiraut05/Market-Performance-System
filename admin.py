from django.contrib import admin
from .models import Region, Vessel, MarketRate, Performance

admin.site.register(Region)
admin.site.register(Vessel)
admin.site.register(MarketRate)
admin.site.register(Performance)
