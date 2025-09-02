from django.shortcuts import render


def index(request):
    return render(request, "index.html")


def proyectos_view(request):
    proyectos = [
        {
            "nombre": "Proyecto 1",
            "descripcion": "Descripción del primer proyecto.",
            "video": "https://www.youtube.com/embed/VIDEO_ID1",
        },
        {
            "nombre": "Proyecto 2",
            "descripcion": "Descripción del segundo proyecto.",
            "video": "https://www.youtube.com/embed/VIDEO_ID2",
        },
        {
            "nombre": "Proyecto 3",
            "descripcion": "Descripción del tercer proyecto.",
            "imagen": "/static/img/proyecto3.png",
            "video": "https://www.youtube.com/embed/VIDEO_ID3",
        },
    ]
    return render(request, "proyectos.html", {"proyectos": proyectos})
