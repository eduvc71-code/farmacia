BEGIN;

CREATE TABLE IF NOT EXISTS usuarios (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    username VARCHAR(50) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    email VARCHAR(100),
    rol VARCHAR(20) NOT NULL CHECK (rol IN ('admin', 'vendedor', 'regente', 'inventario')),
    estado BOOLEAN DEFAULT TRUE,
    ultimo_acceso TIMESTAMP,
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    fecha_actualizacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS categorias (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    descripcion TEXT,
    estado BOOLEAN DEFAULT TRUE
);

CREATE TABLE IF NOT EXISTS productos (
    id SERIAL PRIMARY KEY,
    codigo_barras VARCHAR(50) UNIQUE,
    codigo_interno VARCHAR(50) UNIQUE,
    nombre VARCHAR(200) NOT NULL,
    principio_activo VARCHAR(200),
    categoria_id INTEGER REFERENCES categorias(id),
    descripcion TEXT,
    laboratorio VARCHAR(100),
    presentacion VARCHAR(100),
    ubicacion VARCHAR(100),
    precio_compra NUMERIC(10,2) NOT NULL CHECK (precio_compra >= 0),
    precio_venta NUMERIC(10,2) NOT NULL CHECK (precio_venta >= 0),
    stock_actual INTEGER NOT NULL DEFAULT 0 CHECK (stock_actual >= 0),
    stock_minimo INTEGER DEFAULT 10 CHECK (stock_minimo >= 0),
    lote VARCHAR(50),
    fecha_vencimiento DATE,
    requiere_receta BOOLEAN DEFAULT FALSE,
    es_controlado BOOLEAN DEFAULT FALSE,
    estado BOOLEAN DEFAULT TRUE,
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    fecha_actualizacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CHECK (precio_venta >= precio_compra)
);

CREATE TABLE IF NOT EXISTS clientes (
    id SERIAL PRIMARY KEY,
    tipo_documento VARCHAR(20) NOT NULL DEFAULT 'NINGUNO' CHECK (tipo_documento IN ('CI', 'NIT', 'NINGUNO')),
    numero_documento VARCHAR(20),
    nombre_razon_social VARCHAR(200) NOT NULL,
    direccion VARCHAR(200),
    telefono VARCHAR(20),
    email VARCHAR(100),
    tipo_cliente VARCHAR(30) DEFAULT 'normal' CHECK (tipo_cliente IN ('normal', 'frecuente', 'empresa', 'descuento_especial')),
    puntos_fidelidad INTEGER DEFAULT 0 CHECK (puntos_fidelidad >= 0),
    descuento_porcentaje NUMERIC(5,2) NOT NULL DEFAULT 0.00 CHECK (descuento_porcentaje >= 0 AND descuento_porcentaje <= 100),
    fecha_nacimiento DATE,
    observaciones TEXT,
    estado BOOLEAN DEFAULT TRUE,
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    fecha_actualizacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS ventas (
    id SERIAL PRIMARY KEY,
    numero_venta VARCHAR(20) UNIQUE NOT NULL,
    fecha_venta TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    cliente_id INTEGER REFERENCES clientes(id),
    usuario_id INTEGER REFERENCES usuarios(id) NOT NULL,
    subtotal NUMERIC(10,2) NOT NULL CHECK (subtotal >= 0),
    descuento NUMERIC(10,2) DEFAULT 0 CHECK (descuento >= 0),
    iva NUMERIC(10,2) NOT NULL CHECK (iva >= 0),
    total NUMERIC(10,2) NOT NULL CHECK (total >= 0),
    metodo_pago VARCHAR(50) NOT NULL,
    estado VARCHAR(20) DEFAULT 'completada' CHECK (estado IN ('completada', 'anulada', 'devuelta')),
    observaciones TEXT
);

CREATE TABLE IF NOT EXISTS detalles_ventas (
    id SERIAL PRIMARY KEY,
    venta_id INTEGER REFERENCES ventas(id) NOT NULL,
    producto_id INTEGER REFERENCES productos(id) NOT NULL,
    cantidad INTEGER NOT NULL CHECK (cantidad > 0),
    precio_unitario NUMERIC(10,2) NOT NULL CHECK (precio_unitario >= 0),
    descuento NUMERIC(10,2) DEFAULT 0 CHECK (descuento >= 0),
    subtotal NUMERIC(10,2) NOT NULL CHECK (subtotal >= 0)
);

CREATE TABLE IF NOT EXISTS facturas (
    id SERIAL PRIMARY KEY,
    venta_id INTEGER REFERENCES ventas(id) NOT NULL,
    numero_factura VARCHAR(50) UNIQUE NOT NULL,
    autorizacion_numero VARCHAR(50),
    codigo_control VARCHAR(100),
    cuFD VARCHAR(100),
    fecha_emision TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    nit_cliente VARCHAR(20),
    razon_social_cliente VARCHAR(200),
    total NUMERIC(10,2) NOT NULL CHECK (total >= 0),
    estado_siat VARCHAR(20) DEFAULT 'pendiente',
    xml_dte TEXT,
    cuf VARCHAR(100),
    fecha_envio_siat TIMESTAMP
);

CREATE TABLE IF NOT EXISTS proveedores (
    id SERIAL PRIMARY KEY,
    nit VARCHAR(20) NOT NULL,
    razon_social VARCHAR(200) NOT NULL,
    direccion VARCHAR(200),
    telefono VARCHAR(20),
    email VARCHAR(100),
    contacto VARCHAR(100),
    condiciones_pago VARCHAR(100),
    estado BOOLEAN DEFAULT TRUE,
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS ordenes_compra (
    id SERIAL PRIMARY KEY,
    numero_orden VARCHAR(20) UNIQUE NOT NULL,
    proveedor_id INTEGER REFERENCES proveedores(id) NOT NULL,
    usuario_id INTEGER REFERENCES usuarios(id) NOT NULL,
    fecha_orden TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    fecha_estimada_entrega DATE,
    fecha_recepcion TIMESTAMP,
    total NUMERIC(10,2) NOT NULL CHECK (total >= 0),
    estado VARCHAR(20) DEFAULT 'pendiente' CHECK (estado IN ('pendiente', 'recibida', 'parcial', 'cancelada')),
    observaciones TEXT
);

CREATE TABLE IF NOT EXISTS detalles_ordenes_compra (
    id SERIAL PRIMARY KEY,
    orden_id INTEGER REFERENCES ordenes_compra(id) NOT NULL,
    producto_id INTEGER REFERENCES productos(id) NOT NULL,
    cantidad INTEGER NOT NULL CHECK (cantidad > 0),
    precio_unitario NUMERIC(10,2) NOT NULL CHECK (precio_unitario >= 0),
    subtotal NUMERIC(10,2) NOT NULL CHECK (subtotal >= 0)
);

CREATE TABLE IF NOT EXISTS recetas (
    id SERIAL PRIMARY KEY,
    numero_receta VARCHAR(50) UNIQUE NOT NULL,
    paciente_nombre VARCHAR(200) NOT NULL,
    paciente_ci VARCHAR(20),
    paciente_edad INTEGER,
    medico_nombre VARCHAR(200) NOT NULL,
    medico_matricula VARCHAR(50) NOT NULL,
    fecha_receta DATE NOT NULL,
    diagnostico TEXT,
    usuario_registro INTEGER REFERENCES usuarios(id) NOT NULL,
    estado VARCHAR(20) DEFAULT 'vigente' CHECK (estado IN ('vigente', 'vencida', 'completada')),
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS detalles_recetas (
    id SERIAL PRIMARY KEY,
    receta_id INTEGER REFERENCES recetas(id) NOT NULL,
    producto_id INTEGER REFERENCES productos(id) NOT NULL,
    cantidad INTEGER NOT NULL CHECK (cantidad > 0),
    indicaciones TEXT,
    dispensado BOOLEAN DEFAULT FALSE,
    fecha_dispensacion TIMESTAMP
);

CREATE TABLE IF NOT EXISTS movimientos_inventario (
    id SERIAL PRIMARY KEY,
    producto_id INTEGER REFERENCES productos(id) NOT NULL,
    tipo_movimiento VARCHAR(20) NOT NULL CHECK (tipo_movimiento IN ('entrada', 'salida', 'ajuste', 'merma', 'devolucion')),
    cantidad INTEGER NOT NULL CHECK (cantidad > 0),
    stock_anterior INTEGER NOT NULL CHECK (stock_anterior >= 0),
    stock_nuevo INTEGER NOT NULL CHECK (stock_nuevo >= 0),
    referencia VARCHAR(100),
    usuario_id INTEGER REFERENCES usuarios(id) NOT NULL,
    fecha TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    observaciones TEXT
);

CREATE TABLE IF NOT EXISTS logs_sistema (
    id SERIAL PRIMARY KEY,
    usuario_id INTEGER REFERENCES usuarios(id),
    accion VARCHAR(100) NOT NULL,
    tabla_afectada VARCHAR(50),
    registro_id INTEGER,
    datos_anteriores JSONB,
    datos_nuevos JSONB,
    ip_address VARCHAR(50),
    fecha TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS configuraciones (
    id SERIAL PRIMARY KEY,
    clave VARCHAR(100) UNIQUE NOT NULL,
    valor TEXT NOT NULL,
    descripcion VARCHAR(200),
    fecha_actualizacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_productos_codigo_barras ON productos (codigo_barras);
CREATE INDEX IF NOT EXISTS idx_productos_nombre ON productos (nombre);
CREATE INDEX IF NOT EXISTS idx_productos_categoria ON productos (categoria_id);
CREATE INDEX IF NOT EXISTS idx_productos_stock ON productos (stock_actual);
CREATE INDEX IF NOT EXISTS idx_productos_vencimiento ON productos (fecha_vencimiento);

CREATE INDEX IF NOT EXISTS idx_ventas_fecha ON ventas (fecha_venta);
CREATE INDEX IF NOT EXISTS idx_ventas_cliente ON ventas (cliente_id);
CREATE INDEX IF NOT EXISTS idx_ventas_usuario ON ventas (usuario_id);

CREATE INDEX IF NOT EXISTS idx_facturas_numero ON facturas (numero_factura);
CREATE INDEX IF NOT EXISTS idx_facturas_venta ON facturas (venta_id);

CREATE INDEX IF NOT EXISTS idx_movimientos_producto ON movimientos_inventario (producto_id);
CREATE INDEX IF NOT EXISTS idx_movimientos_fecha ON movimientos_inventario (fecha);

CREATE INDEX IF NOT EXISTS idx_clientes_numero_documento ON clientes (numero_documento);
CREATE INDEX IF NOT EXISTS idx_clientes_nombre ON clientes (nombre_razon_social);
CREATE INDEX IF NOT EXISTS idx_clientes_telefono ON clientes (telefono);
CREATE INDEX IF NOT EXISTS idx_clientes_tipo ON clientes (tipo_cliente);
CREATE INDEX IF NOT EXISTS idx_clientes_estado ON clientes (estado);
CREATE INDEX IF NOT EXISTS idx_ventas_fecha_estado ON ventas (fecha_venta, estado);
CREATE INDEX IF NOT EXISTS idx_detalles_ventas_venta ON detalles_ventas (venta_id);
CREATE INDEX IF NOT EXISTS idx_detalles_ventas_producto ON detalles_ventas (producto_id);

COMMIT;
