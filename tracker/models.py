from django.db import models
from django.contrib.auth.models import User
from django.utils.crypto import get_random_string


class Order(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    tracking_number = models.CharField(max_length=20, unique=True, editable=False)
    origin = models.CharField(max_length=100)
    destination = models.CharField(max_length=100)
    description = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)

    def save(self, *args, **kwargs):
        if not self.tracking_number:
            # Generate a unique tracking number with uppercase letters and digits
            self.tracking_number = self._generate_unique_tracking_number()
        super().save(*args, **kwargs)

    def _generate_unique_tracking_number(self) -> str:
        candidate = get_random_string(length=12).upper()
        while Order.objects.filter(tracking_number=candidate).exists():
            candidate = get_random_string(length=12).upper()
        return candidate

    def __str__(self) -> str:
        return f"{self.tracking_number} ({self.user.username})"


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
