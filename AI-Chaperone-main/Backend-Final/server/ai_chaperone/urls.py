from django.urls import path
from . import views

urlpatterns = [
    path("test", view=views.TestView.as_view()),
    path("validate-user", view=views.RoleValidationView.as_view()),
    path("chat/enquiry/<str:chat_id>", view=views.agent_handler),
    path("chat/mysteria/<str:chat_id>", view=views.chat_handler),
    path("chat/mysteria/<str:chat_id>/history", view=views.ChatHistoryView.as_view()),
    path("talk/<str:chat_id>", view=views.talk_to_assistant),
    path("profile", view=views.ProfileDataView.as_view()),
    path("patients", view=views.PatientCardDataView.as_view()),
    path("task", views.TaskView.as_view()),
    path("register", view=views.RegisterView.as_view()),
    path("patients/<int:patient_id>", view=views.PatientDataView.as_view()),
]