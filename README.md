# Fernanda Market

Una tiendita de una sola página para compartir con amigos. Sin frameworks, sin base de datos, sin nada que compilar: son solo unos pocos archivos.

```
index.html     la página (no hace falta tocarla)
portada.jpg    imagen que aparece al compartir el link
products.js    configuración + lista de productos  ← el único archivo que editás
photos/        fotos de los productos, una carpeta por producto
inbox/         acá tirás las fotos nuevas antes de cargar un producto
add.py         pasa las fotos de inbox/ a photos/, las achica y agrega el producto
```

Los precios se muestran en pesos argentinos (ej. `ARS 150.000`). En `products.js` poné solo el número: `price: 150000`.
Para un precio en dólares agregá `currency: "USD"` al producto (ej. `price: 1100, currency: "USD"` → `USD 1.100`).

## Agregar productos

1. Pasá las fotos del celu a la compu (AirDrop, Google Fotos, WhatsApp Web, cable… como te quede cómodo).
2. Dentro de `inbox/`, creá **una carpeta por producto** con el nombre `nombre - precio`:
   ```
   inbox/
     Sillón gris - 150000/
       IMG_4012.HEIC
       IMG_4013.HEIC
       nota.txt          ← opcional: estado, medidas, etc.
     Bicicleta rodado 26 - 120.000/
       foto.jpg
   ```
   La primera foto por orden alfabético es la portada (podés renombrarlas `01.jpg`, `02.jpg`… para elegir el orden). Sirven JPG, PNG, HEIC (iPhone) y WEBP, y también videos MP4/MOV.
   Si no querés poner precio, nombrá la carpeta `nombre - consultar`: se muestra "Consultar precio" y el botón de WhatsApp pregunta cuánto sale.
3. Decile a Claude *"cargá lo que hay en inbox"*, o corré vos:
   ```bash
   python3 add.py
   ```
   Las fotos se achican para que la página cargue rápido en el celu, cada producto se agrega a `products.js` y su carpeta se borra de `inbox/`. Si una carpeta tiene algún problema (sin fotos, nombre mal puesto), se deja ahí y te avisa.

Para un solo producto también podés tirar las fotos sueltas en `inbox/` y correr:
```bash
python3 add.py "Sillón gris" 150000 "Tiene una marquita en el apoyabrazos"
```

## Marcar como vendido / cambiar precio / sacar un producto

Abrí `products.js` y editá el producto:
- vendido → agregá `sold: true,` (pasa al final, en gris)
- precio → cambiá el número
- sacarlo → borrá el bloque `{ ... },` (y su carpeta en `photos/`)

## WhatsApp

`whatsapp` en `products.js` ya tiene `5491166618461` (+54 9 11 6661-8461). Con eso aparecen:
- un botón fijo **"¿Dudas? Escribime"** abajo a la derecha, para consultas generales
- un botón **"Consultar por WhatsApp"** en cada producto, con el nombre y el precio ya escritos en el mensaje

Para cambiar el número, poné solo dígitos con código de país, sin `+` ni espacios. Si lo dejás vacío (`""`), los botones se ocultan.

## Online

La página está publicada con GitHub Pages en **https://adugarte121.github.io/fernanda-market/**
(repositorio: https://github.com/adugarte121/fernanda-market).

Cada vez que cambies algo (productos nuevos, vendidos, precios), subilo con:
```bash
git add -A && git commit -m "Actualizo productos" && git push
```
O decile a Claude *"subí los cambios"*. GitHub tarda 1 o 2 minutos en actualizar la página.

El repositorio es público: cualquiera puede ver los archivos (igual que la página). La carpeta `inbox/` no se sube.
