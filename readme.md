Act as a senior full-stack developer. Your task is to create a logistics web application called "Transporterra 24/7" using Python with the Django framework and Daisy UI for the frontend.

**Project Goal:**
The application allows clients to register, log in, and track their shipments. An administrator will manage the orders and update the tracking statuses through the Django admin panel.

Here is a step-by-step plan. Please follow it carefully.

---

### **Step 1: Project Setup**

1.  Initialize a new Django project named `transporterra`.
2.  Create a new Django app named `tracker`.
3.  Install the necessary packages:
    ```bash
    pip install django django-crispy-forms crispy-tailwind django-recaptcha
    ```
4.  Configure `settings.py`:
    * Add `tracker`, `crispy_forms`, `crispy_tailwind`, and `captcha` to `INSTALLED_APPS`.
    * Set up `CRISPY_ALLOWED_TEMPLATE_PACKS = "tailwind"`
    * Set up `CRISPY_TEMPLATE_PACK = "tailwind"`
    * Add your `RECAPTCHA_PUBLIC_KEY` and `RECAPTCHA_PRIVATE_KEY`.
5.  Set up Tailwind CSS and Daisy UI for the project. Configure `tailwind.config.js` to include Daisy UI:
    ```javascript
    /** @type {import('tailwindcss').Config} */
    module.exports = {
      content: [
          './templates/**/*.html',
          './**/templates/**/*.html'
      ],
      theme: {
        extend: {},
      },
      plugins: [require("daisyui")],
    }
    ```

---

### **Step 2: Database Models (`tracker/models.py`)**

Create the following models:

1.  **Order Model**: To store shipment details.
    * `user`: `ForeignKey` to the default Django `User` model.
    * `tracking_number`: `CharField` with `max_length=20`, `unique=True`. Auto-generate this upon creation.
    * `origin`: `CharField` (e.g., "Алматы, Казахстан").
    * `destination`: `CharField` (e.g., "Мадрид, Испания").
    * `description`: `TextField` for the content of the shipment.
    * `created_at`: `DateTimeField` with `auto_now_add=True`.

2.  **TrackingStatus Model**: To store the history of an order's journey.
    * `order`: `ForeignKey` to the `Order` model with `related_name='statuses'`.
    * `status`: `CharField` with predefined choices.
    * `location`: `CharField` (e.g., "Склад в Алматы", "Таможня в Стамбуле").
    * `timestamp`: `DateTimeField` with `auto_now_add=True`.

Here's an example for the `TrackingStatus` model:
```python
class TrackingStatus(models.Model):
    STATUS_CHOICES = [
        ('ACCEPTED', 'Принят на складе'),
        ('IN_TRANSIT', 'В пути'),
        ('CUSTOMS', 'Проходит таможню'),
        ('ARRIVED', 'Прибыл в пункт назначения'),
        ('DELIVERED', 'Доставлен'),
    ]
    order = models.ForeignKey(Order, related_name='statuses', on_delete=models.CASCADE)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES)
    location = models.CharField(max_length=100)
    timestamp = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-timestamp'] # Show newest status first
