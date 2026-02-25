from django.urls import path
from .views import ExpenseListCreateView, ExpenseDeleteView

urlpatterns = [
    path('expenses/', ExpenseListCreateView.as_view(), name='expense-list-create'),
    path('expenses/<int:pk>/', ExpenseDeleteView.as_view(), name='expense-delete'),
]