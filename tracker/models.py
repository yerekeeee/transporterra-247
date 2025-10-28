from django.db import models
from django.contrib.auth.models import User
from django.utils.crypto import get_random_string


def generate_tracking_number() -> str:
    """Generate a 12-character alphanumeric tracking number."""
    return get_random_string(12).upper()


class Order(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    tracking_number = models.CharField(max_length=20, unique=True, editable=False)
    origin = models.CharField(max_length=100)
    destination = models.CharField(max_length=100)
    description = models.TextField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def save(self, *args, **kwargs):
        if not self.tracking_number:
            # Ensure uniqueness by retrying if collision occurs
            for _ in range(5):
                candidate = generate_tracking_number()
                if not Order.objects.filter(tracking_number=candidate).exists():
                    self.tracking_number = candidate
                    break
        super().save(*args, **kwargs)

    def __str__(self) -> str:
        return f"{self.tracking_number} — {self.user.username}"


class TrackingStatus(models.Model):
    STATUS_CHOICES = [
        ('ACCEPTED', 'Принят на складе'),
        ('IN_TRANSIT', 'В пути'),
        ('CUSTOMS', 'Проходит таможню'),
        ('ARRIVED', 'Прибыл в пункт назначения'),
        ('DELIVERED', 'Доставлен'),
    ]

    order = models.ForeignKey('Order', related_name='statuses', on_delete=models.CASCADE)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES)
    location = models.CharField(max_length=100)
    timestamp = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-timestamp']

    def __str__(self) -> str:
        return f"{self.get_status_display()} @ {self.location}"

# Create your models here.
