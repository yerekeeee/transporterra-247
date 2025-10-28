from django.contrib import admin
from .models import Order, TrackingStatus


class TrackingStatusInline(admin.TabularInline):
    model = TrackingStatus
    extra = 1
    fields = ("status", "location", "timestamp")
    readonly_fields = ("timestamp",)


@admin.register(Order)
class OrderAdmin(admin.ModelAdmin):
    list_display = ("tracking_number", "user", "origin", "destination", "created_at")
    search_fields = ("tracking_number", "user__username", "origin", "destination")
    list_filter = ("created_at",)
    inlines = [TrackingStatusInline]


@admin.register(TrackingStatus)
class TrackingStatusAdmin(admin.ModelAdmin):
    list_display = ("order", "status", "location", "timestamp")
    list_filter = ("status", "timestamp")
    search_fields = ("order__tracking_number", "location")
