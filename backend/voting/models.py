from django.db import models

class Candidate(models.Model):
    POSITION_CHOICES = [
        ('President', 'President'),
        ('Secretary', 'Secretary'),
        ('General Member', 'General Member'),
    ]

    name = models.CharField(max_length=100)
    position = models.CharField(max_length=50, choices=POSITION_CHOICES)
    year = models.IntegerField()
    gender = models.CharField(max_length=10)
    wallet_address = models.TextField()
    image = models.ImageField(upload_to='candidates/')

    def __str__(self):
        return f"{self.name} - {self.position}"