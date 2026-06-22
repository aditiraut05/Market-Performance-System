from django import forms
from ..dashboard.models import MarketRate, Vessel, Region

class MarketRateForm(forms.ModelForm):
    class Meta:
        model = MarketRate
        fields = ['region', 'market_rate', 'entry_date']
        widgets = {
            'entry_date': forms.DateInput(attrs={'type': 'date'}),
        }

class VesselForm(forms.ModelForm):
    class Meta:
        model = Vessel
        fields = ['vessel_name', 'hire_rate', 'region']

class RegionForm(forms.ModelForm):
    class Meta:
        model = Region
        fields = ['name']
