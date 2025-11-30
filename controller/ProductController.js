const productModel = require("../model/Products");

async function CreateProduct(req, res) {
  const { nombre, descripcion, precio, imagenUrl } = req.body;
  console.log("=== CreateProduct iniciado ===");
  console.log("Body recibido:", req.body);
  console.log("nombre:", nombre);
  console.log("descripcion:", descripcion);
  console.log("precio:", precio);
  console.log("imagenUrl length:", imagenUrl ? imagenUrl.length : "undefined");

  try {
    const nuevoProducto = new productModel({
      nombre,
      descripcion,
      precio,
      imagen: imagenUrl,
    });

    console.log("Producto creado, intentando guardar...");
    const productoGuardado = await nuevoProducto.save();
    console.log("Producto guardado exitosamente:", productoGuardado._id);

    if (productoGuardado) {
      res.status(201).json({
        status: "success",
        message: "Producto guardado con exito",
        productoGuardado,
      });
    }
  } catch (error) {
    console.log("=== ERROR en CreateProduct ===");
    console.log("Mensaje de error:", error.message);
    console.log("Stack completo:", error);
    res.status(500).json({
      status: "error",
      message: "Error al guardar el producto",
      error: error.message,
    });
  }
}

async function EliminarProducto(req, res) {
  const productoId = req.params.id;

  try {
    const productoEliminar = await productModel.findByIdAndDelete(productoId);

    if (productoEliminar) {
      res.status(201).json({
        status: "success",
        message: "Producto eliminado con exito",
        productoEliminar,
      });
    }
  } catch (error) {
    console.log("503, error al eliminar el producto", productoId);
  }
}

// editarProducto
async function EditarProducto(req, res) {
  try {
    const { id } = req.params;
    
    console.log("=== EditarProducto iniciado ===");
    console.log("ID del producto:", id);
    console.log("Body recibido:", req.body);

    // Soportar ambos formatos: req.body.data o req.body directo
    let data = req.body.data || req.body;
    
    // Si data contiene imagenUrl, convertir a imagen
    if (data.imagenUrl) {
      data.imagen = data.imagenUrl;
      delete data.imagenUrl;
    }

    console.log("Datos a actualizar:", data);

    const productoEditado = await productModel.findByIdAndUpdate(id, data, {
      new: true
    });

    console.log("Producto actualizado:", productoEditado._id);

    if (productoEditado) {
      res.status(201).json({
        status: "success",
        message: "Producto editado con exito",
        productoEditado,
      });
    }
  } catch (error) {
    console.log("503, error al editar el producto", error);
    res.status(500).json({
      status: "error",
      message: "Error al editar el producto",
      error: error.message,
    });
  }
}

// traerTodosLosProductos

async function TraerProductos(req, res) {
  console.log('req', req);
  try {
    const productos = await productModel.find();
    console.log(productos);

    if (productos.length == 0) {
      res.status(200).json({
        status: "success",
        message: "No existen productos, crea uno",
      });
    }

    if (productos) {
      // productos no es undefined
      res.status(200).json({
        status: "success",
        message: "Productos",
        productos,
      });
    }
  } catch (error) {
    res.status(503).json({
      status: "error",
      message: "Error en el servidor",
    });
  }
}

// traerUnProductoEspecifico

async function traerUnProductoEspecifico (req, res) {
  const {id} = req.params;

  try {
    const productoAMostrar = await productModel.findById(id);

    if (productoAMostrar) {
       res.status(200).json({
        status: "success",
        message: "Producto",
        producto,
      });
    }

  } catch (error) {
    
  }


}

module.exports = {
  CreateProduct,
  EliminarProducto,
  TraerProductos,
  EditarProducto
};
